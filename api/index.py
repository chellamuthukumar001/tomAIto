import os
import json
import io
import torch
import torch.nn as nn
import torchvision.transforms as transforms
import torch.nn.functional as F
from PIL import Image
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

# Vercel Runtime will look for 'app'
app = FastAPI(title="TomAItrix Neural Farming API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Use absolute paths for models and labels
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LABELS_PATH = os.path.join(BASE_DIR, "labels.json")
MODEL_PATH = os.path.join(BASE_DIR, "tomato_disease_detector.pt")

if os.path.exists(LABELS_PATH):
    with open(LABELS_PATH, "r") as f:
        LABELS = json.load(f)
else:
    LABELS = {}

device = torch.device('cpu') # Force CPU on Vercel

class CustomCNN(nn.Module):
    def __init__(self, num_classes=10):
        super(CustomCNN, self).__init__()
        self.conv1 = nn.Conv2d(3, 16, 3, padding=1)
        self.relu = nn.ReLU()
        self.pool = nn.MaxPool2d(2, 2)
        self.conv2 = nn.Conv2d(16, 32, 3, padding=1)
        self.fc1 = nn.Linear(32 * 32 * 32, 128)
        self.fc2 = nn.Linear(128, num_classes)

    def forward(self, x):
        x = self.pool(self.relu(self.conv1(x)))
        x = self.pool(self.relu(self.conv2(x)))
        x = x.view(-1, 32 * 32 * 32)
        x = self.relu(self.fc1(x))
        x = self.fc2(x)
        return x

print("Loading local custom PyTorch model for Vercel...")
model = CustomCNN(num_classes=len(LABELS) or 10)
try:
    if os.path.exists(MODEL_PATH):
        model.load_state_dict(torch.load(MODEL_PATH, map_location=device))
        model.to(device)
        model.eval()
        print("Model loaded successfully!")
        model_loaded = True
    else:
        print(f"Model file not found at {MODEL_PATH}")
        model_loaded = False
except Exception as e:
    print(f"Error loading model: {e}")
    model_loaded = False

# Skip CLIP on Vercel to avoid hitting timeout/size limits during cold starts
# You can re-enable this if you deploy on Render/Railway
validator_loaded = False

transform = transforms.Compose([
    transforms.Resize((128, 128)),
    transforms.ToTensor(),
])

ADVICE_DICT = {
    "Tomato___Bacterial_spot": {
        "stage": "Early to Mid Stage",
        "cause": "Caused by Xanthomonas bacteria, favored by high moisture and warm temperatures. Spreads rapidly by water splash.",
        "prevention": "Use disease-free seeds and transplants. Apply copper-based fungicides when symptoms first appear. Avoid overhead watering to reduce wetness on leaves."
    },
    "Tomato___Early_blight": {
        "stage": "Mid to Late Stage",
        "cause": "Caused by the fungus Alternaria solani. Spores survive in plant debris and soil, spreading upward during warm, wet weather.",
        "prevention": "Prune lower leaves to improve air circulation. Use crop rotation and apply protective fungicides proactively."
    },
    "Tomato___Late_blight": {
        "stage": "Rapid / Late Stage",
        "cause": "Caused by the water mold Phytophthora infestans. Thrives in cool, extremely wet environments and destroys plants in days.",
        "prevention": "Ensure excellent drainage. Destroy infected plants immediately. Apply systemic fungicides before prolonged rain."
    },
    "Tomato___Leaf_Mold": {
        "stage": "Mid Stage",
        "cause": "Fungal infection from Passalora fulva, primarily an issue in high-humidity environments like unventilated greenhouses.",
        "prevention": "Keep relative humidity below 85%. Provide adequate spacing for airflow and prune heavily."
    },
    "Tomato___Septoria_leaf_spot": {
        "stage": "Early to Mid Stage",
        "cause": "Caused by the fungus Septoria lycopersici, typically attacking the oldest leaves first due to splashing rain or irrigation.",
        "prevention": "Apply mulch to prevent soil splashing. Remove affected lower leaves and use registered fungicides."
    },
    "Tomato___Spider_mites Two-spotted_spider_mite": {
        "stage": "Any Stage",
        "cause": "Tiny arachnids that suck plant sap, thriving in hot, dry, and drought-stressed conditions.",
        "prevention": "Keep plants adequately watered. Introduce predatory mites or spray with horticultural oils or completely covering insecticidal soaps."
    },
    "Tomato___Target_Spot": {
        "stage": "Mid Stage",
        "cause": "Caused by the fungus Corynespora cassiicola, forming bullseye-like lesions under high relative humidity.",
        "prevention": "Improve airflow and avoid overcrowding. Do not leave plant debris over winter."
    },
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
        "stage": "Systemic Viral Stage",
        "cause": "A devastating begomovirus transmitted exclusively by the silverleaf whitefly.",
        "prevention": "Use virus-resistant tomato varieties. Actively control whitefly populations using sticky traps and insecticidal sprays."
    },
    "Tomato___Tomato_mosaic_virus": {
        "stage": "Systemic Viral Stage",
        "cause": "A highly contagious virus transmitted by contact via contaminated hands, tools, or clothing.",
        "prevention": "Wash hands with soap before touching plants. Disinfect tools frequently and plant resistant cultivars."
    },
    "Tomato___healthy": {
        "stage": "Healthy",
        "cause": "Excellent growing conditions, proper watering, and good genetics.",
        "prevention": "Maintain your current routine! Ensure consistent watering, periodic fertilization, and regular scouting."
    }
}

@app.post("/predict")
@app.post("/api/predict")
async def predict_disease(file: UploadFile = File(...)):
    if not model_loaded:
        return {"error": "Model failed to load on server."}

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        
        # Preprocess
        input_tensor = transform(image).unsqueeze(0).to(device)
        
        # Inference
        with torch.no_grad():
            outputs = model(input_tensor)
            probs = F.softmax(outputs, dim=1)
            confidence, predicted = torch.max(probs, 1)
            
        class_id = str(predicted.item())
        confidence_val = confidence.item()
        
        disease_name = LABELS.get(class_id, "Unknown Disease")
        clean_name = disease_name.replace("Tomato___", "").replace(" Two-spotted spider mite", "").replace("_", " ")
        advice_info = ADVICE_DICT.get(disease_name, {
            "stage": "Unknown",
            "cause": "Could not be determined automatically.",
            "prevention": "Consult a local agricultural expert."
        })
        
        return {
            "prediction": clean_name,
            "confidence": confidence_val,
            "stage": advice_info["stage"],
            "cause": advice_info["cause"],
            "prevention": advice_info["prevention"],
            "class_id": int(class_id)
        }
    except Exception as e:
        return {"error": str(e)}

@app.get("/api/health")
def health_check():
    return {"status": "ok", "model_loaded": model_loaded}
