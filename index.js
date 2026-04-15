const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors()); // Critical: Access-Control-Allow-Origin: *

app.get('/api/classify', async (req, res) => {
    const { name } = req.query;

    // 1. Validation
    if (!name) return res.status(400).json({ status: "error", message: "Name parameter is missing" });
    if (typeof name !== 'string') return res.status(422).json({ status: "error", message: "Name must be a string" });

    try {
        // 2. Call External API
        const response = await axios.get(`https://api.genderize.io?name=${name}`);
        const { gender, probability, count } = response.data;

        // 3. Handle Edge Cases
        if (!gender || count === 0) {
            return res.status(200).json({ status: "error", message: "No prediction available for the provided name" });
        }

        // 4. Processing Logic
        const is_confident = probability >= 0.7 && count >= 100;
        
        res.status(200).json({
            status: "success",
            data: {
                name,
                gender,
                probability,
                sample_size: count,
                is_confident,
                processed_at: new Date().toISOString()
            }
        });

    } catch (error) {
        res.status(502).json({ status: "error", message: "Upstream server failure" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));