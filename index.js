const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Tableau temporaire des tickets
let tickets = [
    {
        id: 1,
        client: "Ahmed",
        sujet: "PC en panne"
    },
    {
        id: 2,
        client: "Sara",
        sujet: "Imprimante ne fonctionne pas"
    }
];

// ===============================
// Route d'accueil
// ===============================
app.get("/", (req, res) => {
    res.json({
        message: "Bienvenue dans l'API Support Technique"
    });
});

// ===============================
// Afficher tous les tickets
// ===============================
app.get("/tickets", (req, res) => {
    res.json(tickets);
});

// ===============================
// Afficher un ticket par ID
// ===============================
app.get("/tickets/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        return res.status(404).json({
            message: "Ticket introuvable"
        });
    }

    res.json(ticket);
});

// ===============================
// Ajouter un nouveau ticket
// ===============================
app.post("/tickets", (req, res) => {

    const { client, sujet } = req.body;

    // Vérification
    if (!client || !sujet) {
        return res.status(400).json({
            message: "Client et sujet obligatoires"
        });
    }

    const nouveauTicket = {
        id: tickets.length + 1,
        client,
        sujet
    };

    tickets.push(nouveauTicket);

    res.status(201).json({
        message: "Ticket ajouté avec succès",
        ticket: nouveauTicket
    });
});

// ===============================
// Lancer le serveur
// ===============================
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});