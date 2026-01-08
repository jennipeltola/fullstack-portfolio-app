/**
 * Component for a general info page about the application.
 * Displays the origin of the project and credits.
 */

import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./App.css";

const About = () => {
    const { t } = useTranslation();

    return (
        <div className="about">
            <h1>{t("aboutView")}</h1>
                <p>{t("aboutApp1")}</p>
                <p>{t("aboutApp2")}</p>
                <p>{t("aboutApp3")}</p>
                <p>{t("aboutApp4")}</p>
            <h3>{t("aboutApp5")}</h3>
                <p>{t("aboutApp6")}</p>
                {/* Display only the Flaticon text as an external link */}
                <p>{t("aboutApp7").split("Flaticon.com")[0]}
                    <a href="https://www.flaticon.com" target="blank" className="iconlink">Flaticon.com</a>
                .</p>
            <Link to="/" className="link">
                <button className="returnhome">{t("returnButton")}</button>
            </Link>
        </div>
    );
};

export default About;
