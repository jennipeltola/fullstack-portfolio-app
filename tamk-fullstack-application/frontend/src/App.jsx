/**
 * Home page component of the application which uses Router to navigate between the views.
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Admin from "./Admin";
import User from "./User";
import Questions from "./Questions";
import Manager from "./Manager";
import EditQuestion from "./EditQuestion";
import About from "./About";
import "./App.css";
import "./i18n";
import englishFlag from "./assets/english.png";
import finnishFlag from "./assets/finnish.png";

const App = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/user" element={<User />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/manager" element={<Manager />} />
          <Route path="/questions/edit/:id" element={<EditQuestion />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
};

const Home = () => {
  // Use the i18n translation tool method to change the language
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (

  <div className="welcome">
    <h1>{t("welcome")}</h1>
    <div className="language-select">
      <h3>{t("selectLang")}</h3>
      <img
        src={englishFlag}
        alt="English"
        onClick={() => changeLanguage("eng")}
        className="flag"
      />
      <img
        src={finnishFlag}
        alt="Finnish"
        onClick={() => changeLanguage("fin")}
        className="flag"
      />
      </div>
      <h3>{t("selectRole")}</h3>
      <Link to="/admin" className="link">
        <button>{t("admin")}</button>
      </Link>
        <p>{t("adminText")}</p>

      <Link to="/user" className="link">
        <button>{t("user")}</button>
      </Link>
        <p>{t("userText")}</p>

      <Link to="/about" className="link">
        <button>{t("about")}</button>
      </Link>
        <p>{t("aboutText")}</p>
    </div>

  )
};

export default App;
