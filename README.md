# COMP 3133 – Lab Test 1  
## Real-Time Chat Application  
**Student ID:** 101401017  
**Name:** Kirk Douglas  

---

## 📌 Overview
This is a real-time chat application built using Node.js, Express, Socket.io, and MongoDB.  
Users can sign up, log in, join predefined rooms, chat in real-time, see typing indicators, and log out.  
All user accounts and chat messages are stored in MongoDB.

---

## 🛠 Technologies Used
- Node.js  
- Express.js  
- Socket.io  
- MongoDB / Mongoose  
- HTML, CSS, Bootstrap  
- jQuery & Fetch API  

---

## 🚀 How to Run the Application

### 1. Install dependencies
npm install

### 2. Start MongoDB  
If MongoDB is installed as a Windows service:
net start MongoDB
### 3. Start the Node server
node server.js

### 4. Open the app in your browser:
http://localhost:3000/signup.html



---

## 📂 Features Implemented

### ✔ User Signup  
- Creates an account  
- Stores user in MongoDB  
- Validates unique username  

### ✔ Login & Logout  
- Uses Fetch API  
- Stores session using `localStorage`  
- Logout clears localStorage  

### ✔ Room Selection  
- Users select from predefined rooms (devops, cloud, covid19, sports, nodeJS)  
- Join and leave room options included  

### ✔ Real-Time Chat  
- Send/receive messages instantly via Socket.io  
- Messages saved into MongoDB (`GroupMessage` schema)  

### ✔ Typing Indicator  
- Shows “User is typing…” in real-time  

---

## 🔗 GitHub Repository  
**https://github.com/kirkdouglas9000/101401017_lab_test1_chat_app**

---

