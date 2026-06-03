# 🚀 Real-Time Chat Application

A modern real-time chat application built with **Ruby on Rails**, **ActionCable**, **Devise Authentication**, and **PostgreSQL**. This project demonstrates full-stack web development concepts including authentication, WebSockets, database relationships, and real-time communication.

---

## ✨ Features

### 🔐 Authentication

* User Registration
* User Login / Logout
* Secure Password Encryption using Devise
* Unique Username Validation

### 💬 Real-Time Messaging

* Instant message delivery using ActionCable
* Live message broadcasting to all connected users
* No page refresh required
* WebSocket-based communication

### 🗄️ Persistent Storage

* Messages stored in PostgreSQL
* User-message associations
* Historical chat retrieval
* Automatic timestamp tracking

### 🛡️ Security

* CSRF Protection
* HTML Escaping to prevent XSS attacks
* Authenticated WebSocket connections
* Strong model validations

---

## 🏗️ Tech Stack

| Technology      | Purpose                      |
| --------------- | ---------------------------- |
| Ruby on Rails 7 | Backend Framework            |
| PostgreSQL      | Database                     |
| Devise          | Authentication               |
| ActionCable     | Real-Time Communication      |
| JavaScript      | Frontend Interactivity       |
| Bootstrap 5     | UI Styling                   |
| Importmap       | JavaScript Module Management |

---

## 📂 Database Schema

### Users

| Column             | Type     |
| ------------------ | -------- |
| id                 | Integer  |
| username           | String   |
| email              | String   |
| encrypted_password | String   |
| created_at         | Datetime |
| updated_at         | Datetime |

### Messages

| Column     | Type     |
| ---------- | -------- |
| id         | Integer  |
| content    | Text     |
| user_id    | Integer  |
| created_at | Datetime |
| updated_at | Datetime |

### Relationships

* A User can have many Messages
* A Message belongs to one User

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/chat_app.git
cd chat_app
```

### Install Dependencies

```bash
bundle install
```

### Setup Database

```bash
rails db:create
rails db:migrate
```

### Start Server

```bash
rails server
```

Visit:

```text
http://localhost:3000
```

---

## 🔧 Configuration

### ActionCable

The application uses ActionCable for real-time communication.

```ruby
mount ActionCable.server => "/cable"
```

### Devise

User authentication is handled by Devise with customized registration parameters.

---

## 📸 Application Flow

1. User signs up
2. User logs in
3. User enters chat room
4. Message is submitted
5. Message is saved to PostgreSQL
6. ActionCable broadcasts message
7. Connected users receive message instantly

---

## 🧠 Concepts Demonstrated

* MVC Architecture
* RESTful Routes
* WebSockets
* Authentication & Authorization
* ActiveRecord Associations
* Real-Time Event Broadcasting
* JavaScript Event Handling
* Database Migrations
* Rails Importmap

---

## 🚀 Future Enhancements

* Private Messaging
* Group Chats
* Online Presence Indicators
* Typing Indicators
* Message Reactions
* File Sharing
* User Profiles
* Read Receipts
* Message Search
* Chat Rooms

---

## 👨‍💻 Author

Athar Iqbal

Built as a learning project to explore Ruby on Rails, Devise Authentication, ActionCable, and real-time web application development.

---

## 📜 License

This project is open source and available under the MIT License.
