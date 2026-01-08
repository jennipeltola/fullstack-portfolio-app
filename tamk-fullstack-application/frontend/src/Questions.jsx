/**
 * Component for Admin view, where user can create new question data for the quiz.
 * New data is input in a form with fields for English, Finnish and two wrong choices.
 * Includes input validation from the backend, status messages and console log/errors.
*/
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./App.css";
import { t } from "i18next";

const Questions = () => {
    const [questions, setQuestions] = useState([]);
    const [newEnglish, setNewEnglish] = useState("");
    const [newFinnish, setNewFinnish] = useState("");
    const [wrongChoice1, setWrongChoice1] = useState("");
    const [wrongChoice2, setWrongChoice2] = useState("");
    const [message, setMessage] = useState("");
    const [tag, setTag] = useState("");

    // Timed feedback message
    const timedMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(""), 3000); // Erase the messages after 3 seconds
    };
    // Handles the submission of new question data
    const addQuestion = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior, the message won't show without this
        if (!newEnglish.trim() || !newFinnish.trim() || !wrongChoice1.trim() || !wrongChoice2.trim() || !tag || tag === "default") {
            window.scrollTo({   // Scrolls the page back up in case of error
                top: 0,
                behavior: "smooth",
            });
            alert(t("alerts.alert1"));
            console.error("Please fill in all the required fields (English, Finnish, two wrong choices, category).");
            timedMessage(t("messages.message1"));
            return;
        }
        const apiUrl = "/api/questions";

        const newQuestion = {
            english: newEnglish,
            finnish: newFinnish,
            wrongChoices: [wrongChoice1, wrongChoice2],
            tag,
        };

        try {
            const response = await axios.post(apiUrl, newQuestion);
            console.info(response.data);
            setQuestions([...questions, response.data]);

            setNewEnglish("");
            setNewFinnish("");
            setWrongChoice1("");
            setWrongChoice2("");
            setTag("");
            window.scrollTo({   // Scrolls the page back up after submission
                top: 0,
                behavior: "smooth",
            });
            alert(t("alerts.alert2"));
            timedMessage(t("messages.message2"));
        } catch (err) {
            console.error("Error in saving new data:", err.response ? err.response.data : err.message);
            timedMessage(t("messages.message3"));
        }
    };

    return (
        <><div className="questions">
            <h1>{t("createView")}</h1>
            <p>{t("createText")}</p>
            <p>{t("createTextMore")}</p>
            {message && <p className="message">{message}</p>}
            <form onSubmit={addQuestion}>
                <div className="label-group">
                    <label htmlFor="eng">{t("engWord")}</label>
                    <input
                        type="text"
                        id="eng"
                        placeholder={t("phEnglish")}
                        value={newEnglish}
                        onChange={(e) => setNewEnglish(e.target.value)} />
                </div>
                <div className="label-group">
                    <label htmlFor="fin">{t("finWord")}</label>
                    <input
                        type="text"
                        id="fin"
                        placeholder={t("phFinnish")}
                        value={newFinnish}
                        onChange={(e) => setNewFinnish(e.target.value)} />
                </div>
                <div className="label-group">
                    <label htmlFor="fail1">{t("firstWrong")}</label>
                    <input
                        type="text"
                        id="fail1"
                        placeholder={t("phWrong1")}
                        value={wrongChoice1}
                        onChange={(e) => setWrongChoice1(e.target.value)} />
                </div>
                <div className="label-group">
                    <label htmlFor="fail2">{t("secondWrong")}</label>
                    <input
                        type="text"
                        id="fail2"
                        placeholder={t("phWrong2")}
                        value={wrongChoice2}
                        onChange={(e) => setWrongChoice2(e.target.value)} />
                </div>
                <div className="label-group">
                    <label htmlFor="tag">{t("quizCat")}</label>
                    <select className="dropdown"
                        id="tag"
                        value={tag}
                        onChange={(e) => setTag(e.target.value)}>
                        <option value="default">{t("catChoose")}</option>
                        <option value="misc">{t("category.misc")}</option>
                        <option value="animals">{t("category.animals")}</option>
                        <option value="food">{t("category.food")}</option>
                        <option value="objects">{t("category.objects")}</option>
                        <option value="people">{t("category.people")}</option>
                    </select>
                </div>
                <button type="submit">{t("addButton")}</button>
            </form>
        </div>
        <Link to="/manager" className="link">
                <button>{t("manageButton")}</button>
        </Link>
        <Link to="/" className="link">
                <button className="returnhome">{t("returnButton")}</button>
            </Link></>
    );
};

export default Questions;
