/**
 * Component for the Admin view where the user can choose from the actions of creating and managing data.
 */

import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./App.css";

const Admin = () => {
    const { t } = useTranslation();

    return (
        <div className="admin">
            <h1>{t("adminView")}</h1>
                <Link to="/questions" className="link">
                    <button>{t("questionButton")}</button>
                </Link>
                <Link to="/manager" className="link">
                    <button>{t("manageButton")}</button>
                </Link>
                <Link to="/" className="link">
                    <button className="returnhome">{t("returnButton")}</button>
                </Link>
        </div>
    );
};

export default Admin;
