const https = require('https');
https.get('https://openrouter.ai/api/v1/models', (res) => {
    let data = '';
    res.on('data', (c) => data += c);
    res.on('end', () => {
        const models = JSON.parse(data).data;
        const free = models.filter(m => m.id.endsWith(':free')).map(m => m.id);
        console.log(free.slice(0, 10));
    });
});
