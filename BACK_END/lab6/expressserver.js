import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();


// Middleware to read JSON data

app.use(express.json());

const userData = [
    {
        id: 101,
        name: "Abhay",
        email: "abhay@123gmail.com",
    },
    {
        id: 102,
        name: "kumar",
        email: "kumar@123gmail.com",
    },
    {
        id: 103,
        name: "Abhishek",
        email: "abhishek@123gmail.com",
    },
];

const PORT = process.env.PORT || 3000;


// GET /

app.get("/", (req, res) => {
    res.send("Welcome to Express Server");
});


// GET /msg

app.get("/msg", (req, res) => {
    res.status(200).send("Welcome to backend");
});


// GET /user

app.get("/user", (req, res) => {

    const userdata = {
        id: 101,
        name: "Anmol",
        email: "yr667721@gmailcom",
        department: "CSE"
    };

    console.log(JSON.stringify(userdata));

    res.status(200).json(userdata);
});


// GET /registered

app.get("/registered", (req, res) => {
    res.status(200).json(userData);
});


// POST /create

app.post("/create", (req, res) => {

    const data = req.body;

    const newUser = {
        id: data.id,
        name: data.name,
        email: data.email,
        department: data.department
    };

    userData.push(newUser);

    res.status(201).json(newUser);
});


// GET /user/:id

app.get("/user/:id", (req, res) => {

    const id = Number(req.params.id);

    const user = userData.find(user => user.id === id);

    if (!user) {
        return res.status(404).send("User not found");
    }

    res.status(200).json(user);
});


// Start server

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


// 

app.get("/students", async (req, res) => {
  try {
    const students = await students.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message:error.message });
  }
}
);

