/**
 * Functions for database queries.
 */

const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database(':memory:', (err) => {
    if (err) {
        console.error('Error connecting to in-memory SQLite database:', err);
    } else {
        console.log('Connected to in-memory SQLite database.');

        // Initialize the database schema
        db.serialize(() => {
            // Create the table for quiz data
            db.run(
                `CREATE TABLE questions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          english TEXT NOT NULL,
          finnish TEXT NOT NULL,
          wrongChoices TEXT NOT NULL,
          tag TEXT NOT NULL
          )`
            );
        });
    }
});

// Insert new question data to the database
const newQuestion = (question) => {
    console.log("Saving new question data to the database...");
    return new Promise((resolve, reject) => {
        const { english, finnish, wrongChoices, tag } = question;
        db.run(
            "INSERT INTO questions (english, finnish, wrongChoices, tag) VALUES (?, ?, ?, ?)",
            [english, finnish, wrongChoices, tag], (err) => {
                if (err) {
                    return reject(new Error("Saving new data failed: " + err.message));
                }
                db.get("SELECT last_insert_rowid() as id", (err, row) => {
                    if (err) {
                        return reject(new Error("Failed to retrieve ID data:" + err.message));
                    }
                    resolve({ id: row.id, ...question });
                })
            }
        );
    });
};

// Select all questions
const selectAll = () => {
    console.log("Fetching all questions...");
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM questions", [], (err, rows) => {
            if (err) {
                return reject(new Error("Cannot find requested data: " + err.message));
            }
            resolve(rows);
        });
    });
};

// Select questions by ID
const selectById = (id) => {
    console.log(`Searching for question id ${id}...`);
    return new Promise((resolve, reject) => {
        db.get("SELECT * FROM questions WHERE id = ?", [id], (err, rows) => {
            if (err) {
                return reject(new Error("Id not found: " + err.message));
            }
            if (!rows) {
                return reject(new Error("ID not found."));
            }
            resolve(rows);
        });
    });
};

// Select questions by tag
const selectByTag = (tag) => {
    console.log("Fetching questions by the given tag...");
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM questions WHERE tag = ?", [tag], (err, rows) => {
            if (err) {
                return reject(new Error("Cannot find questions by tag: " + err.message));
            }
            resolve(rows);
        });
    });
};

// Delete questions by ID
const deleteById = (id) => {
    console.log(`Deleting id number ${id} from database...`);
    return new Promise((resolve, reject) => {
        db.run("DELETE FROM questions WHERE id = ?", [id], (err, result) => {
            if (err) {
                return reject(new Error("Cannot delete id: " + err.message));
            }
            console.log("Deleted ID:", id);
            resolve(result);
        },
        );
    });
};

// Delete all data
const deleteAll = () => {
    console.log("Deleting all questions from the database...");
    return new Promise((resolve, reject) => {
        db.run(`DELETE FROM questions`, [], function (err, result) {
            if (err) {
                return reject(new Error("Failed to delete all questions: " + err.message));
            }
            resolve(result);
        });
    });
};

// Update question data (with AI help)
const updateById = (id, updatedData) => {
    return new Promise((resolve, reject) => {
        // Dynamically create the SET part of the SQL query
        // Retrieve the keys of updatedData object fields and create a "name = ?" string with ? as value placeholder, then join them in a single string
        const fields = Object.keys(updatedData).map((key) => `${key} = ?`).join(", ");
        // Retrieve the new values
        const values = Object.values(updatedData);
        if (fields === "") {
            return reject(new Error("No fields to update"));
        }
        db.run(
            `UPDATE questions SET ${fields} WHERE id = ?`,
            [...values, id],
            function (err) {
                if (err) {
                    return reject(new Error("Error updating data: " + err.message));
                }
                if (this.changes === 0) {   // Check if any rows were updated
                    return reject(new Error("No question found with that ID"));
                }
                resolve({ id, ...updatedData });
            }
        );
    });
};

process.on('SIGINT', () => {
    console.log('Shutting down...');
    db.close((err) => {
        if (err) {
            console.error('Error closing the database:', err);
        } else {
            console.log('Database connection closed.');
        }
        process.exit(0);
    });
});

module.exports = { db, newQuestion, selectAll, selectById, selectByTag, deleteById, deleteAll, updateById };