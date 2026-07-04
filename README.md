# forge2-qualifier-amantrivedi
# 🚀 AI-Powered Kanban Board (Forge2 Qualifier)

An AI-powered Kanban Board inspired by Trello, built as part of the **Forge2 Qualifier**. This project combines a modern React frontend, a Laravel backend, and autonomous AI agents (Hermes & OpenClaw) to assist with planning, coding, project management, and developer workflows.

---

# 📖 Overview

The project demonstrates how AI agents can collaborate with developers to build a full-stack web application while maintaining modern software engineering practices.

The application provides:

- 📋 Kanban Board Management
- 📌 Task Creation & Management
- 👥 Team Collaboration
- 🏷 Labels & Categories
- 📅 Due Dates
- 📎 Comments & Activity
- 🔄 Drag & Drop Task Movement
- 🤖 AI Assisted Development
- 💬 Slack Integration
- 🧠 Persistent AI Memory
- 🌐 Browser Automation

---

# 🎯 Purpose

The purpose of this project is to demonstrate:

- Full Stack Development
- AI Assisted Software Engineering
- Autonomous AI Workflows
- REST API Development
- Modern React Development
- Laravel Backend Architecture
- Multi-Agent Collaboration
- Developer Productivity using AI

---

# ✨ Features

## Project Management

- Create Boards
- Create Lists
- Create Cards
- Edit Cards
- Delete Cards
- Drag & Drop Cards
- Move Cards Between Lists
- Assign Due Dates
- Add Labels
- Assign Members

---

## AI Features

- AI Coding Assistant
- AI Project Planning
- AI Code Generation
- AI Documentation
- AI Memory
- AI Status Reports
- AI Autonomous Tasks
- AI Browser Automation
- AI Terminal Control
- AI File Editing

---

# 🏗 System Architecture

```
                Slack Workspace
                      │
                      ▼
             Hermes Gateway
                      │
                      ▼
                Hermes Agent
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
    OpenClaw Agent          Browser Tools
          │                       │
          ▼                       ▼
      Laravel API           Local Computer
          │
          ▼
       MySQL Database
          │
          ▼
      React Frontend
```

---

# 🧠 AI Agents Used

## Hermes Agent

Responsibilities

- Project Planning
- Memory Management
- Long-term Context
- Autonomous Tasks
- Slack Integration
- Browser Automation
- Computer Use
- Code Generation
- Documentation

---

## OpenClaw

Responsibilities

- Coding Agent
- Tool Execution
- File Editing
- Terminal Commands
- Git Operations
- Project Analysis

---

# ⚙ Technology Stack

## Frontend

- React 19
- Vite
- Material UI (MUI)
- React Router DOM
- Axios
- @dnd-kit (Drag & Drop)

---

## Backend

- Laravel 13
- PHP 8.5+
- Composer

---

## Database

- MySQL

---

## AI Technologies

- Hermes Agent
- OpenClaw
- Nous Portal
- Groq API
- Slack Gateway

---

## Development Tools

- VS Code
- Git
- GitHub
- Postman
- PowerShell
- Node.js
- npm
- Composer
- XAMPP

---

## Messaging Platform

- Slack

---

# 📂 Project Structure

```
TrelloClone
│
├── backend
│   ├── app
│   ├── routes
│   ├── database
│   ├── config
│   ├── resources
│   └── public
│
├── frontend
│   ├── src
│   │
│   ├── api
│   ├── components
│   ├── pages
│   ├── styles
│   └── assets
│
├── README.md
└── .gitignore
```

---

# 🚀 Installation Guide

## Prerequisites

Install:

- PHP 8.2+
- Composer
- Node.js
- npm
- Git
- XAMPP / MySQL
- VS Code
- Slack Account
- Hermes Agent
- OpenClaw

---

# Clone Repository

```bash
git clone https://github.com/yourusername/forge2-qualifier.git

cd forge2-qualifier
```

---

# Backend Setup

```bash
cd backend

composer install

cp .env.example .env

php artisan key:generate

php artisan migrate

php artisan serve
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# Environment Variables

Backend

```
APP_NAME=Forge2

DB_CONNECTION=mysql

DB_DATABASE=trello_clone

DB_USERNAME=root

DB_PASSWORD=
```

Frontend

```
VITE_API_URL=http://127.0.0.1:8000/api
```

---

# AI Configuration

Hermes

```
hermes setup
```

Configure

- Nous Portal
- Slack
- Browser Tools
- Memory

---

OpenClaw

```
openclaw onboard
```

Configure

- Slack
- Groq
- Gateway

---

# Running the Project

Backend

```bash
php artisan serve
```

Frontend

```bash
npm run dev
```

Hermes

```bash
hermes
```

OpenClaw

```bash
openclaw
```

Slack Gateway

```bash
hermes gateway
```

---

# Application Workflow

```
User

↓

React UI

↓

Laravel REST API

↓

MySQL Database

↓

Hermes AI

↓

OpenClaw

↓

Slack Notifications
```

---

# REST API

## Boards

GET

POST

PUT

DELETE

---

## Lists

GET

POST

PUT

DELETE

---

## Cards

GET

POST

PUT

DELETE

---

## Users

GET

POST

PUT

DELETE

---

# Database Schema

Boards

```
id

name

created_at

updated_at
```

Lists

```
id

board_id

title

position
```

Cards

```
id

list_id

title

description

due_date

label

assigned_to
```

Users

```
id

name

email
```

---

# Folder Explanation

backend/

Laravel REST API

frontend/

React Application

database/

Database Migrations

routes/

API Routes

components/

Reusable UI Components

pages/

Application Pages

api/

Axios Services

---

# AI Workflow

Hermes

↓

Plans Tasks

↓

OpenClaw

↓

Writes Code

↓

Laravel

↓

Stores Data

↓

React

↓

Displays UI

↓

Slack

↓

Reports Progress

---

# Development Guidelines

- Use Git branches
- Write reusable components
- Follow REST principles
- Use environment variables
- Write meaningful commit messages
- Keep code modular
- Follow Laravel conventions
- Follow React best practices

---

# Coding Standards

Frontend

- Functional Components
- Hooks
- Component Reusability

Backend

- MVC Pattern
- REST API
- Resource Controllers
- Validation
- Clean Code

---

# Git Workflow

```
main

↓

feature

↓

commit

↓

push

↓

pull request

↓

merge
```

---

# Testing

Frontend

- Component Testing

Backend

- API Testing

Database

- Migration Testing

Manual

- Browser Testing

---

# Deployment

Frontend

- Vercel

Backend

- Render / Railway

Database

- MySQL

---

# Troubleshooting

Common Issues

- Composer not found
- PHP zip extension missing
- MySQL connection error
- npm dependency conflicts
- Slack gateway issues
- Hermes configuration issues
- OpenClaw gateway issues

---

# Future Improvements

- Authentication
- JWT Login
- Real-time Collaboration
- WebSockets
- Notifications
- Activity Timeline
- Dark Mode
- Mobile Responsive UI
- AI Sprint Planning
- AI Code Review
- AI Issue Tracking
- AI Test Generation
- AI Documentation Generation

---

# Contributors

Aman Trivedi

Forge2 Qualifier Candidate

---

# License

MIT License

---

# Acknowledgements

- Forge2 Program
- Nous Research
- Hermes Agent
- OpenClaw
- Laravel
- React
- Vite
- Material UI
- Slack
- Groq
- Open Source Community
