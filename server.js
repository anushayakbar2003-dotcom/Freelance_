const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let services = [
    { id: 1, name: "Content Writing", category: "Marketing", price: 10000, rating: "A" },
    { id: 2, name: "App Development", category: "Tech", price: 50000, rating: "A" },
    { id: 3, name: "UI/UX Design", category: "Design", price: 28000, rating: "B" }
];
let savedServices = [];
let hiredServices = [];

app.get("/api/services", (req, res) => {
    res.status(200).json(services);
});


app.get("/api/services/:id", (req, res) => {
    let id = Number(req.params.id);

    let service = services.find(s => s.id === id);

    if (!service) {
        return res.status(404).json({ message: "Service not found" });
    }

    res.status(200).json(service);
});
app.post("/api/save", (req, res) => {
    let service = req.body;

    if (!service) {
        return res.status(400).json({ message: "No service provided" });
    }

    savedServices.push(service);

    res.status(200).json({
        message: "Service saved successfully",
        data: savedServices
    });
});
app.post("/api/hire", (req, res) => {
    let service = req.body;

    if (!service) {
        return res.status(400).json({ message: "No service provided" });
    }
    hiredServices.push(service);

    res.status(200).json({
        message: "Service hired successfully",
        data: hiredServices
    });
});

app.get("/api/saved", (req, res) => {
    res.status(200).json(savedServices);
});

app.get("/api/hired", (req, res) => {
    res.status(200).json(hiredServices);
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});