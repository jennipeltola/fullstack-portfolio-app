/**
 * Component for editing question data with the same layout as Question component to keep the style consistent.
 * Includes validation for inputs from the backend.
 */

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";
import "./App.css";

const EditQuestion = () => {
    const { id } = useParams(); // Get question ID from URL

    const [english, setEnglish] = useState("");
    const [finnish, setFinnish] = useState("");
    const [wrongChoice1, setWrongChoice1] = useState("");
    const [wrongChoice2, setWrongChoice2] = useState("");
    const [tag, setTag] = useState("");
    const [message, setMessage] = useState("");

    const { t } = useTranslation();

    const timedMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(""), 3000); // Erase the messages after 3 seconds
    };

    // Fetch existing question data by ID to populate form
    useEffect(() => {
        const fetchQuestion = async () => {
            try {
                const response = await axios.get(`/api/questions/${id}`);
                const question = response.data;
                setEnglish(question.english);
                setFinnish(question.finnish);
                const [wrong1, wrong2] = JSON.parse(question.wrongChoices);
                setWrongChoice1(wrong1);
                setWrongChoice2(wrong2);
                setTag(question.tag);
            } catch (err) {
                console.error("Error fetching question data:", err.response ? err.response.data : err.message);
            }
        };
        fetchQuestion();
    }, [id]);

    const updateQuestion = async (e) => {
        e.preventDefault();  // Prevent default form submission

        if (!english.trim() || !finnish.trim() || !wrongChoice1.trim() || !wrongChoice2.trim() || !tag || tag === "default") {
            window.scrollTo({   // Scrolls the page back up in case of error
                top: 0,
                behavior: "smooth",
            });
            alert(t("alerts.alert1"));
            console.error("Please fill in all the required fields (English, Finnish, two wrong choices, category).");
            timedMessage(t("messages.message1"));
            return;
        }
        // Check which part of the data is being updated
        const updatedData = {};
        if (english !== "") updatedData.english = english;
        if (finnish !== "") updatedData.finnish = finnish;
        if (wrongChoice1 !== "") updatedData.wrongChoices = [wrongChoice1, wrongChoice2];
        if (tag !== "default") updatedData.tag = tag;

        try {
            const response = await axios.patch(`/api/questions/${id}`, updatedData);
            console.info("Question data updated:", response.data);
            window.scrollTo({   // Scroll the page back up after submission
                top: 0,
                behavior: "smooth",
            });
            alert(t("alerts.alert5"));
            timedMessage(t("messages.message8"));
        } catch (err) {
            console.error("Error updating question data:", err.response ? err.response.data : err.message);
            alert(t("alerts.alert6"));
        }
    };

    return (
        <>
            <div className="questions">
                <h1>{t("editView")}</h1>
                <p>{t("editText")}</p>
                <form onSubmit={updateQuestion}>
                    {message && <p className="message">{message}</p>}

                    <div className="label-group">
                        <label htmlFor="eng">{t("engWord")}</label>
                        <input
                            type="text"
                            id="eng"
                            placeholder={t("phEnglish")}
                            value={english}
                            onChange={(e) => setEnglish(e.target.value)}
                        />
                    </div>

                    <div className="label-group">
                        <label htmlFor="fin">{t("finWord")}</label>
                        <input
                            type="text"
                            id="fin"
                            placeholder={t("phFinnish")}
                            value={finnish}
                            onChange={(e) => setFinnish(e.target.value)}
                        />
                    </div>

                    <div className="label-group">
                        <label htmlFor="fail1">{t("firstWrong")}</label>
                        <input
                            type="text"
                            id="fail1"
                            placeholder={t("phWrong1")}
                            value={wrongChoice1}
                            onChange={(e) => setWrongChoice1(e.target.value)}
                        />
                    </div>

                    <div className="label-group">
                        <label htmlFor="fail2">{t("secondWrong")}</label>
                        <input
                            type="text"
                            id="fail2"
                            placeholder={t("phWrong2")}
                            value={wrongChoice2}
                            onChange={(e) => setWrongChoice2(e.target.value)}
                        />
                    </div>

                    <div className="label-group">
                        <label htmlFor="tag">{t("quizCat")}</label>
                        <select className="dropdown"
                            id="tag"
                            value={tag}
                            onChange={(e) => setTag(e.target.value)}
                        >
                            <option value="default">{t("catChoose")}</option>
                            <option value="misc">{t("category.misc")}</option>
                            <option value="animals">{t("category.animals")}</option>
                            <option value="food">{t("category.food")}</option>
                            <option value="objects">{t("category.objects")}</option>
                            <option value="people">{t("category.people")}</option>
                        </select>
                    </div>

                    <button type="submit">{t("buttonSave")}</button>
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

export default EditQuestion;