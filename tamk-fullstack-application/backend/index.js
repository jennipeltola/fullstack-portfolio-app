/**
 * The main backend file that handles the connection
 */

const express = require('express');
const appRequests = require('./routes/requests.js');
const app = express();
const path = require("path");

const port = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/questions', appRequests);

app.get("/", (req, res) => {
  console.info("Welcome to the English learning API!");
  res.status(200).json({
    message: "Welcome to the English learning API",
    endpoints: {
      "GET /api/questions": {
        description: "Retrieve all questions",
        parameters: [],
        example: "/api/questions",
      },
      "POST /api/questions": {
        description: "Add a new question",
        parameters: ["english", "finnish", "wrongChoices", "tag"],
        example: "/api/questions",
      },
      "GET /api/questions/:id": {
        description: "Retrieve a specific question by ID",
        parameters: ["id"],
        example: "/api/questions/1",
      },
      "DELETE /api/questions/:id": {
        description: "Delete a specific question by ID",
        parameters: ["id"],
        example: "/api/questions/1",
      },
      "PUT /api/questions/:id": {
        description: "Update a specific question by ID",
        parameters: ["id", "english", "finnish", "wrongChoices", "tag"],
        example: "/api/questions/1",
      },
      "PATCH /api/questions/:id": {
        description: "Partially update a specific question by ID",
        parameters: ["id", "english, finnish, wrongChoices or tag"],
        example: "/api/questions/1",
      },
    },
    note: "For more detailed usage examples, refer to the API documentation.",
  });
});

app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});


