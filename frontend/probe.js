const OPENROUTER_KEY = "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";
const modelsToTry = [
    "google/gemma-2-9b-it:free",
    "meta-llama/llama-3.1-8b-instruct:free",
    "meta-llama/llama-3-8b-instruct:free",
    "mistralai/mistral-7b-instruct:free",
    "microsoft/phi-3-mini-128k-instruct:free",
    "huggingfaceh4/zephyr-7b-beta:free",
    "google/gemini-flash-1.5-8b:free",
    "openchat/openchat-7b:free",
    "google/gemini-2.0-flash-lite-preview-02-05:free"
];

async function checkModels() {
    for (const model of modelsToTry) {
        console.log("Trying", model);
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: model,
                messages: [{ role: "user", content: "hi" }]
            })
        });
        const data = await res.json();
        if (!data.error) {
            console.log(`\n\nSUCCESS! USE THIS MODEL: ${model}\n\n`);
            return;
        } else {
            console.log(data.error.message);
        }
    }
}

checkModels();
