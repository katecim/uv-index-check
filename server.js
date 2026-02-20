import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

import cities from "./data/cities.js";

const app = express();
const PORT = 3000;

const API_URL = "https://api.openuv.io/api/v1/uv";
const apiKey = ""; // Add your API Key (you can generate one by creating an account on OpenUV.io)

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", async (req, res) => {
    const selectedCity = req.query.city;
    
    if (!selectedCity) {
        res.render("index.ejs", {
            city : null
        });
    } else {
        try {
        const response = await axios.get(API_URL, {
            headers: {
                "x-access-token": apiKey
            },
            params: {
                lat : cities.find(c => c.name === selectedCity).lat,
                lng : cities.find(c => c.name === selectedCity).lng
            }
        });
        const uvIndex = response.data.result.uv;

        res.render("index.ejs", {
            city : selectedCity,
            index : uvIndex.toFixed(1)
        });
        } catch (error) {
            console.log(error);
            res.render("index.ejs", {
                city : selectedCity,
                error : error.response.data.error
            });
        }
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});