
# Cascade - Science-powered task management

Cascade is a scientifically-enhanced productivity application that leverages the Google Gemini API to analyze your tasks and organize them using proven methodologies like the Eisenhower Matrix, ABC Analysis, Kanban, Flow State Theory, Deep Work, and more.

## Features

### Core Methodologies
*   **Eisenhower Matrix**: Automatically categorizes tasks by Urgency and Importance.
*   **ABC Analysis**: Prioritizes tasks as Critical (A), Important (B), or Optional (C).
*   **Kanban Board**: Visual workflow management (Todo -> In Progress -> Review -> Done).
*   **Pomodoro Timer**: Integrated focus timer with work/break cycles.

### Advanced Scientific Insights (Powered by Gemini AI)
*   **Flow State Analysis**: Rates tasks 1-10 on the challenge/skill scale to help you find your "zone".
*   **Deep Work Classification**: Distinguishes between high-focus "Deep Work" and logistical "Shallow Work".
*   **Parkinson's Law**: Suggests aggressive deadlines to prevent work from expanding to fill available time.
*   **Stoic Dichotomy of Control**: Breaks tasks down into what you can control vs. what you can't.
*   **Pareto Principle (80/20)**: Flags high-impact tasks.
*   **Bottleneck Detection**: Identifies tasks that might block others.
*   **Circadian Rhythm Optimization**: Suggests the best time of day for tasks based on energy requirements.

## How to Run

This project is a React application built with Vite.

### Prerequisites
*   Node.js (v14 or higher)
*   npm or yarn
*   **Google Gemini API Key**

### Step 1: Get a Gemini API Key
1.  Go to [Google AI Studio](https://aistudio.google.com/).
2.  Sign in with your Google account.
3.  Click on **"Get API key"** in the left sidebar.
4.  Click **"Create API key"**.
5.  Copy the key string.

### Step 2: Configure the Environment
1.  In the root directory of the project, create a file named `.env`.
2.  Add the following line to the file, replacing `YOUR_API_KEY` with the key you just copied:

```
API_KEY=YOUR_API_KEY_HERE
```

### Step 3: Install Dependencies
Open your terminal in the project folder and run:

```bash
npm install
```

### Step 4: Run the Development Server
Run the following command to start the app:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## Usage Guide

1.  **Add a Task**: Click "Add New Task" in the sidebar. Enter a title (e.g., "Write Q4 Strategy Report").
2.  **AI Analysis**: Click "Add & Analyze". The AI will evaluate the task and present a card with scientific insights (Flow rating, suggested deadline, etc.).
3.  **Accept Suggestions**: Click "Accept Analysis" to save the task with these intelligent metadata tags.
4.  **Views**: Use the top navigation bar to switch between Matrix, Kanban, Calendar, and the **Insights Dashboard**.
5.  **Insights Dashboard**: View your Deep Work ratio, Flow State distribution, and an auto-generated "Smart Day" plan.

## Copyright

Copyright © 2024 Jasleen Bhatti. All rights reserved.
