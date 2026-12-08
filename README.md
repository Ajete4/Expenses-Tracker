# Expenses Tracker

## Overview

Expenses Tracker is a mobile application designed to help users organize and manage their personal expenses through a dedicated expense tracking interface.

Built with React Native and Expo, the application allows users to record, view, update, and delete expenses while maintaining their data locally on the device.

The project demonstrates practical mobile application development, state management, navigation, and persistent data storage.

## Key Features

- Add new expenses.
- View recorded expenses.
- Edit existing expense records.
- Delete expenses.
- Manage expense categories.
- Store expense data locally using AsyncStorage.
- Automatically restore saved expenses when the application is reopened.
- Navigate between dedicated application screens.

## Application Screens

### Home Screen

The main entry point of the application, providing access to expense tracking functionalities.

### Add Expense Screen

A dedicated interface for recording new expenses.

### Expense List Screen

A dedicated screen for accessing recorded expenses.

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and execution environment |
| JavaScript | Application logic |
| React Context API | Global state management |
| React Navigation | Screen navigation |
| AsyncStorage | Persistent local data storage |
| React Hooks | State and lifecycle management |

## Application Architecture

The application separates screen components, navigation, state management, and local data persistence.

ExpenseContext provides centralized access to expense data and operations across the application.

AsyncStorage is used to persist expense records locally, allowing saved data to remain available after the application is closed.

React Navigation provides stack-based navigation between the application screens.

## Project Structure

    Expenses-Tracker/
    ├── assets/
    ├── src/
    │   └── screens/
    │       ├── HomeScreen.js
    │       ├── AddExpenseScreen.js
    │       └── ExpenseListScreen.js
    ├── App.js
    ├── ExpenseContext.js
    ├── app.json
    ├── index.js
    ├── package.json
    └── package-lock.json

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go or a compatible mobile emulator

### Installation

Clone the repository:

    git clone https://github.com/Ajete4/Expenses-Tracker.git

Navigate to the project directory:

    cd Expenses-Tracker

Install dependencies:

    npm install

Start the application:

    npx expo start

Open the application using Expo Go or a compatible emulator.

## Project Objectives

- Develop a practical mobile application using React Native.
- Implement centralized state management.
- Apply persistent local storage techniques.
- Implement expense creation, retrieval, updating, and deletion.
- Organize application functionality into reusable components and dedicated screens.

## Author

**Ajete Ibishi**

Computer Science and Engineering Graduate

MSc Student in Cloud and Edge Computing

[GitHub Profile](https://github.com/Ajete4)
