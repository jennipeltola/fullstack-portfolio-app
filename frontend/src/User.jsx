/*
* Component for User view, where the user can take a quiz based on the words stored in the database by Admin.
* Includes handleShuffle function that uses Fisher-Yates (Knuth Shuffle) algorithm, which shuffles the elements of an array into a randomized order.
*/

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";
import "./User.css";
import "./App.css";

const User = () => {
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [tag, setTag] = useState("");

    const { t } = useTranslation();

    // Fetch questions from the server
    useEffect(() => {
        const fetchQuestions = async () => {
            const apiUrl = '/api/questions';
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

    // Handle shuffling the answer choices into a randomized array
    const handleShuffle = (shuffleArray) => {
        for (let i = shuffleArray.length -1; i > 0; i--) {  // Start with the last element in the array
            const j = Math.floor(Math.random() * (i + 1));  // Get a random index between 0 and i (array max length) and round it down to the nearest integer
            [shuffleArray[i], shuffleArray[j]] = [shuffleArray[j], shuffleArray[i]];  // Swap the array elements, no need for a temporary array
        }
    };

    // Filter questions based on the tag or choose all questions
    const taggedQuestions = tag === "all"
    ? questions
    : questions.filter((selected) => selected.tag === tag);

    // Handle user's choice
    const handleAnswer = (selectedOption) => {
        const currentQuestion = taggedQuestions[currentQuestionIndex];
        if (selectedOption === currentQuestion.finnish) {   // Add 1 point if user selects the correct option
            setScore(score + 1);
        }
        if (currentQuestionIndex + 1 < taggedQuestions.length) {  // Move to the next index (next question)
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setShowScore(true);
        }
    };

    // Reset the quiz to retake it
    const resetQuiz = () => {
        setTag(""); // Go back to the category selection by resetting tag
        setCurrentQuestionIndex(0);
        setScore(0);
        setShowScore(false);
    };

    // Choose the category of questions
    if(!tag) {
        return (
            <><div className="quiz">
                <h1>{t("catChoose")}</h1>
                <button onClick={() => setTag("all")}>{t("category.all")}</button>
                <button onClick={() => setTag("misc")}>{t("category.misc")}</button>
                <button onClick={() => setTag("animals")}>{t("category.animals")}</button>
                <button onClick={() => setTag("food")}>{t("category.food")}</button>
                <button onClick={() => setTag("objects")}>{t("category.objects")}</button>
                <button onClick={() => setTag("people")}>{t("category.people")}</button>
            </div><Link to="/" className="link">
                    <button className="returnhome">{t("returnButton")}</button>
                </Link></>
        );
    }

    // Check if there are questions in the selected category
    if(taggedQuestions.length === 0) {
        return (
            <><div className="quiz">
                <h1>{t("userView")}</h1>
                <button onClick={() => setTag("")}>{t("catNew")}</button>
            </div><Link to="/" className="link">
                    <button className="returnhome">{t("returnButton")}</button>
                </Link></>

        );
    }

    // Show results and reload the User view by pressing the button
    if (showScore) {
        return (
            <><div className="result">
                <h1>{t("quizDone")}</h1>
                <p>
                    {t("score", { score, total: taggedQuestions.length })}
                </p>

            </div>
                <button onClick={() => resetQuiz()}>{t("tryAgain")}</button>
            <Link to="/" className="link">
                    <button className="returnhome">{t("returnButton")}</button>
                </Link></>
        );
    }

    // Show message if there is no data
    if (!questions.length) {
        return <p>{t("noQuestions")}</p>;
    }

    const currentQuestion = taggedQuestions[currentQuestionIndex];
    const choices = [currentQuestion.finnish, ...JSON.parse(currentQuestion.wrongChoices)];

    handleShuffle(choices);

    return (
        <><div className="quiz">
            <h1>{t("quizTitle")}</h1>
            <h2>{t("quizCat")} {t(`category.${tag}`)}
            </h2>
            <p>
                {t("questionNumber", {
                    current: currentQuestionIndex + 1,
                    total: taggedQuestions.length,
                })}
            </p>

            <h2>{currentQuestion.english}</h2>
                {choices.map((choice, index) => (
                    <button
                        className="answers"
                        key={index}
                        onClick={() => handleAnswer(choice)}>
                        {choice}
                    </button>
                ))}
            </div>
        <Link to="/" className="link">
                <button className="returnhome">{t("returnButton")}</button>
        </Link></>

    );
};

export default User;
