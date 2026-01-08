/**
 * Component for managing question data, where user can view, edit and delete the questions.
*/

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";
import "./Manager.css";
import "./App.css";

const Manager = () => {
    const [questions, setQuestions] = useState([]);
    const [message, setMessage] = useState("");
    const apiUrl = '/api/questions';

    const { t } = useTranslation();

    const timedMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(""), 3000); // Erase the messages after 3 seconds
    };

    // Fetch questions from the server
    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await axios.get(apiUrl);
                console.info(response.data);
                setQuestions(response.data);
            } catch (error) {
                console.error("Error fetching questions:", error);
            }
        };
        fetchQuestions();
    }, []);

    // Delete a single question
    const deleteQuestion = async (id) => {
        try {
            await axios.delete(`${apiUrl}/${id}`);
            setQuestions(questions.filter((question) => question.id !== id));   // Filter the questions to exclude the deleted id
            alert(t("alerts.alert3"))
            timedMessage(t("messages.message4"));
        } catch (error) {
            console.error("Error deleting question:", error);
            timedMessage(t("messages.message5"));
        }
    };

    // Delete all questions
    const deleteAll = async () => {
        try {
            await axios.delete(apiUrl);
            setQuestions([]);   // Empty the questions data
            alert(t("alerts.alert4"))
            timedMessage(t("messages.message6"));
        } catch (error) {
            console.error("Error deleting questions:", error);
            timedMessage(t("messages.message7"));
        }
    };

    return (
        <>
            <div className="manager">
                <h1>{t("manageView")}</h1>
                <p>{t("manageText")}</p>

                {/* Display message for success/failure */}
                {message && <p className="message">{message}</p>}

                {questions.length === 0 && (
                    <p className="no-questions">
                        {t("manageEmpty")}
                    </p>
                )}

                {questions.length > 0 && (
                    <div className="overflow">
                    <table>
                        <thead>
                            <tr>
                                <th>{t("tableHead.english")}</th>
                                <th>{t("tableHead.finnish")}</th>
                                <th>{t("tableHead.wrongChoice1")}</th>
                                <th>{t("tableHead.wrongChoice2")}</th>
                                <th>{t("tableHead.category")}</th>
                                <th>{t("tableHead.actions")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {questions.map((question) => {
                                const wrongChoices = JSON.parse(question.wrongChoices);
                                return (
                                    <tr key={question.id}>
                                        <td>{question.english}</td>
                                        <td>{question.finnish}</td>
                                        <td>{wrongChoices[0]}</td>
                                        <td>{wrongChoices[1]}</td>
                                        <td>{t(`category.${question.tag}`)}</td>
                                        <td>
                                            <button onClick={() => deleteQuestion(question.id)} className="delete">
                                                {t("buttonDelete")}
                                            </button>
                                            <Link to={`/questions/edit/${question.id}`} className="link">
                                                <button className="edit">{t("buttonEdit")}</button>
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    </div>
                )}

                {questions.length > 0 && (
                    <button onClick={deleteAll} className="clear">
                        {t("buttonDeleteAll")}
                    </button>
                )}
            </div>

            <Link to="/questions" className="link">
                                <button>{t("questionButton")}</button>
                            </Link>

            <Link to="/" className="link">
                <button className="returnhome">{t("returnButton")}</button>
            </Link>
        </>
    );
};

export default Manager;
