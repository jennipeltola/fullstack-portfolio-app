# Learn English!

[Link to the application](https://tamk-fullstack-application.onrender.com)

# About

This is a fullstack application made as a part of TAMK (Tampere University of Applied Sciences) study course. It allows the user to create, edit and delete English/Finnish word pairs into a in-memory database and then take a quiz based on the data.

The layout is designed to be mobile-first and the app works both on desktop and mobile sized screens.

# Motivation

When I first received the assignment, I immediately had the idea to modify it to suit the needs of my autistic daughter, who was almost 5 years old during the time of development and was oddly interested in learning the English language. Instead of using the suggested layout where the user would have to type in the translations for the words, I made the app to look more like a quizzing game where the user has to pick the correct translation from a couple of options. This worked better for my daughter, who could read English but not write it. I also wanted to design the program to be reusable in order to develop it further during my own time, so that it could later be used as a quizzing app for other subjects as well.

# Build status

**13/12/2024** - 1.0.0 Initial release\
**10/01/2025** - 2.0.0 Second release\
**19/01/2025** - 3.0.0 Final release

# Installation

Click the link at the beginning of this file or click [HERE](https://tamk-fullstack-application.onrender.com). If you're running the program from your command prompt, follow these instructions:
 - Ensure you have the latest Node.js installed on your computer (you can get it [HERE](https://nodejs.org/en)
 - Open your command prompt and type in the command
   ```
   git clone https://github.com/jennipeltola/fullstack-portfolio-app.git
   ```
 - Navigate to the root of the project, for example:
   ```
   C:\Users\You\cd fullstack-portfolio-app
   ```
 - Type in commands:
   ```
   npm install
   npm start
   ```
 - Click on the provided link to enter the app\
   ![Example](https://github.com/user-attachments/assets/20d788a9-db3d-4391-93ee-581bc5d4c930)

# Tools used

**Backend**  - SQLite, Javascript, Node.js\
**Frontend** - Vite + React, Javascript, CSS

# Features

The app uses in-memory SQLite database, so you don't need a separate file for storing data. The backend and frontend have been set to run concurrently, so you need only one command to start the app in CLI.

The game could be also played by quizzing words in other languages, but the current UI is designed for English-Finnish only. If the user wishes to try the quiz in other languages, they must navigate to the "Create Quiz Words" view and input the quiz word into the "English Word" field of the form and the correct translation into the "Finnish Word" field of the form. Future development is planned to fix the issue for better usage of the app.

# How to use

The app consists of different views with their own features:

**Admin** - This view allows the user to create and manage new questions for the quiz and store then into the database.
 - Create Quiz Words: Create new data for the quiz by filling the form
 - Manage Quiz Words: View, edit or delete the data created for the quiz

**Player** - In this view, the user can take the quiz of the words stored into the database. The user is first prompted to choose the category of the words they wish to quiz.

# Localization

The UI and pop-up messages have been translated in Finnish and the user may choose their language from the Home page of the app.

# Screenshots

## Homepage
<img src="https://github.com/user-attachments/assets/a968ac8a-9ff7-45b8-91c3-76546b96e427" width="420">

## Admin View
<img src="https://github.com/user-attachments/assets/2780acbc-d75b-4f28-a352-4f0ca13a5cf0" width="420">

## Manager View
<img src="https://github.com/user-attachments/assets/b8c6f14b-2017-4faf-998e-e42363735dca" width="600">

## Player View
<img src="https://github.com/user-attachments/assets/a85a7477-e761-4322-b37c-430b83d57172" width="600">

# Future development

There are plans to modify the app to become a general quizzing game, which could then be used for other topics than languages as well with more functions to make it easier to use, for example image support, premade downloadable databases, support for the user's own categories etc.
