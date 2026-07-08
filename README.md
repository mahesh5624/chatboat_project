# 🤖 Customer Support Chatbot with Case Memory

An AI-powered customer support system that integrates the **Google Gemini API**, **FastAPI**, **React**, and **MongoDB Atlas** to provide intelligent, context-aware customer assistance with ticket management and role-based access control.

---

## 🧠 System Architecture

Customer → React Frontend → FastAPI Backend → Google Gemini API
↓
MongoDB Atlas
↓
Case Memory & Ticket Database

---

## ✨ Features

### 🤖 AI-Powered Chatbot

* Google Gemini API integration
* Context-aware conversations using case memory
* Intelligent response generation
* Conversation history

### 👥 User Management

* Secure user authentication
* Role-based access control

  * Customer
  * Support Agent
  * Admin
* JWT-based authentication

### 🎫 Ticket Management

* Create support tickets
* Track ticket status
* Update and manage tickets
* Conversation history for each case

### 🌐 Web Application

* Responsive React interface
* Real-time chatbot interaction
* User-friendly dashboard
* Secure login and registration

---

## 🗄️ Database

MongoDB Atlas (Cloud Database)

Stores:

* User Information
* Support Tickets
* Chat History
* Case Memory
* User Roles
* Authentication Data

---

## ⚙️ Backend APIs

* User Registration
* User Login
* JWT Authentication
* Chat Response Generation
* Ticket Creation
* Ticket Tracking
* Role Management

---

## 🏗️ Project Structure

```text
chatbot_project
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── auth.py
│   ├── chat.py
│   ├── database.py
│   ├── models.py
│   ├── config.py
│   ├── main.py
│   └── requirements.txt
│
├── README.md
└── .gitignore
```

---

## 🚀 How It Works

### User Authentication

* User registers or logs in.
* JWT token is generated.
* Role-based access is provided.

### Chat Process

1. User enters a query.
2. Request is sent to the FastAPI backend.
3. Google Gemini API generates an intelligent response.
4. Previous conversation history (case memory) is considered.
5. Response is displayed to the user.
6. Chat history is stored in MongoDB.

### Ticket Management

* Customer creates a support ticket.
* Ticket details are stored in MongoDB.
* Support Agent reviews and updates the ticket.
* Admin manages users and monitors the system.

---

## 🔧 Technologies Used

* Python
* FastAPI
* React.js
* MongoDB Atlas
* Google Gemini API
* JWT Authentication
* HTML
* CSS
* JavaScript
* Git
* GitHub

---

## ⚠️ Important Note

* Google Gemini API is used for AI-powered responses.
* MongoDB Atlas stores chat history and ticket information.
* JWT Authentication secures user access.
* Case Memory enables context-aware conversations across multiple interactions.

---

## 💬 Interview Explanation

> "I developed a full-stack AI-powered customer support chatbot using FastAPI, React, MongoDB Atlas, and Google Gemini API. The system supports role-based authentication, ticket management, and case memory, allowing the chatbot to generate context-aware responses while securely managing customer support operations."

---

## 📌 Future Improvements

* Voice-based customer support
* Multi-language support
* Email integration
* File attachment support
* Real-time notifications
* Analytics dashboard
* Sentiment analysis
* Mobile application

---

## 👨‍💻 Author

**Mahesh Korra**

GitHub: https://github.com/mahesh5624

LinkedIn: https://linkedin.com/in/korra-mahesh-5a6429330

---

🤖 **Building Smarter Customer Support with AI** 🚀
