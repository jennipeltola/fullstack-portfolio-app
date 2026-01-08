/**
 * HTTP route handling functions.
 */

const express = require("express");
const router = express.Router();
const { newQuestion, selectAll, selectById, selectByTag, deleteById, deleteAll, updateById } = require("../database");
const { newQuestionValidate, partialValidate, idValidate } = require('../validation');

// Fetch all questions
router.get('/', async (req, res) => {
    try {
        const questions = await selectAll();
        console.info("Searching complete.")
        res.json(questions);
    } catch (err) {
        console.error("Fetching questions failed: ", err.message);
        res.status(500).json({ error: "An error occurred in fetching data." });
    }
});

// Fetch questions by ID
router.get("/:id", async (req, res) => {
    const { error } = idValidate.validate({ id: parseInt(req.params.id) });
    if (error) {
        console.error("Error in validating ID.");
        return res.status(400).json({ error: error.details[0].message });
    }
    try {
        const question = await selectById(parseInt(req.params.id));
        console.info(`Found question by id ${req.params.id}`);
        res.json(question);
    } catch (err) {
        console.error("Error in finding the requested id:", err.message);
        return res.status(404).json({
            error: "No question found for the given ID. Check that the ID is correct.",
        });
    }
});

// Fetch questions by tag
router.get('/tag/:tag', async (req, res) => {
    const { tag } = req.params;
    try {
        const questions = await selectByTag(tag);
        if (questions.length === 0) {
            return res.status(404).json({ error: "No questions found for the given tag." });
        }
        res.json(questions);
    } catch (err) {
        console.error("Fetching questions by tag failed: ", err.message);
        res.status(500).json({ error: "An error occurred in fetching data by tag." });
    }
});

// Save new question data
router.post("/", async (req, res) => {
    const { error } = newQuestionValidate.validate(req.body);   // Validate input
    if (error) {
        console.error("Error in validating input. Ensure all the requirements have been met.");
        return res.status(400).json({ error: error.details[0].message });
    }
    const { english, finnish, wrongChoices, tag } = req.body;
    try {
        const saveData = await newQuestion({ english, finnish, wrongChoices: JSON.stringify(wrongChoices), tag, });
        console.info("Inserted new data successfully.");
        res.status(201).json(saveData);
    } catch (err) {
        console.error("Saving data failed:", err.message);
        res.status(500).json({ error: "Error in saving data. Make sure the requirements have been met." });
    }
});

// Replace question data
router.put("/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const { error: idError } = idValidate.validate({ id });
    const { error: dataError } = newQuestionValidate.validate(req.body);    // Validate ID and updated data
    if (idError) {
        console.error("Error in validating ID. Ensure the ID is correct.");
        return res.status(400).json({ error: idError.details[0].message });
    }
    if (dataError) {
        console.error("Error in validating data. Ensure all the requirements have been met.");
        return res.status(400).json({ error: dataError.details[0].message });
    }
    try {
        const findQuestion = await selectById(id);
        if (!findQuestion) {
            console.error("An error occurred in finding the question ID data.");
            return res.status(404).json({ error: "Data not found for the given ID." });
        }
        const replaceQuestion = await updateById(id, {
            english: req.body.english,
            finnish: req.body.finnish,
            wrongChoices: JSON.stringify(req.body.wrongChoices),
            tag: req.body.tag,
        });
        console.info("Question data replaced successfully.");
        res.json(replaceQuestion);
    } catch (err) {
        console.error("Replacing question data failed:", err.message);
        res.status(500).json({ error: "An error occurred in replacing the question data." });
    }
});

// Update question
router.patch("/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const { error: idError } = idValidate.validate({ id });
    const { error: dataError } = partialValidate.validate(req.body);    // Validate ID and data
    if (idError) {
        console.error("Error in validating ID. Ensure the ID is correct.");
        return res.status(400).json({ error: idError.details[0].message });
    }
    if (dataError) {
        console.error("Error in validating data. Ensure all the requirements have been met.");
        return res.status(400).json({ error: dataError.details[0].message });
    }
    const updatedData = {}; // Check which parts of the data are being updated
    if (req.body.english !== undefined) updatedData.english = req.body.english;
    if (req.body.finnish !== undefined) updatedData.finnish = req.body.finnish;
    if (req.body.wrongChoices !== undefined) updatedData.wrongChoices = JSON.stringify(req.body.wrongChoices);
    if (req.body.tag !== undefined) updatedData.tag = req.body.tag;
    try {
        const findQuestion = await selectById(id);
        if (!findQuestion) {
            console.error("An error occurred in finding the question ID data.");
            return res.status(404).json({ error: "Question not found for the given id." });
        }
        const updateQuestion = await updateById(id, updatedData);
        console.info("Question data updated successfully.");
        res.json(updateQuestion);
    } catch (err) {
        console.error("Updating part of question data failed:", err.message);
        res.status(500).json({ error: "An error occurred in updating the question data." });
    }
});

// Delete a question by ID
router.delete("/:id", async (req, res) => {
    const { error } = idValidate.validate({ id: req.params.id });   // Validate input
    if (error) {
        console.error("Error in validating input. Ensure all the requirements have been met.");
        return res.status(400).json({ error: error.details[0].message });
    }
    const id = parseInt(req.params.id);
    try {
        await deleteById(id);
        console.info("Successfully deleted question data.");
        res.status(204).send();
    } catch (err) {
        console.error("Error in deleting data:", err.message);
        return res.status(404).json({
            error:
                "Delete failed with the given id. Check that the question id is correct.",
        });
    }
});

// Delete all questions
router.delete("/", async (req, res) => {
    try {
        await deleteAll();
        res.status(200).json({ message: "Deleted data successfully." });
    } catch (err) {
        console.error("Failed to delete questions: ", err.message);
        res.status(500).json({ error: "An error occurred in deleting all question data." });
    }
});

module.exports = router;