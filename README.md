# 🔍 Digital Footprint Analyzer

A full-stack web application that analyzes a user's digital presence and evaluates potential cybersecurity risks based on publicly available data.

---

## 🚀 Features

* 🔎 Username presence detection across multiple platforms
* 📧 Email breach analysis (demo-based)
* 🔐 Password leak detection using Have I Been Pwned API
* 🌐 Simulated online mentions tracking
* 📊 Risk score calculation (Low → Critical)
* 💡 Personalized security recommendations

---

## 🛠️ Tech Stack

**Frontend**

* React (Vite)
* Tailwind CSS (if used)

**Backend**

* Node.js
* Express.js

---

## 📂 Project Structure

```
digitalFootprintAnalyser/
│── client/        # React frontend
│── server/        # Node.js backend 
│── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/digitalFootprintAnalyser.git
cd digitalFootprintAnalyser
```

---

### 2️⃣ Setup Backend

```bash
cd server
npm install
```

Run the backend:

```bash
node server.js
```

Server will start on:

```
http://localhost:5000
```

---

### 3️⃣ Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Endpoint          | Description        |
| ----------------- | ------------------ |
| `/api/analyze`    | Full digital scan  |
| `/api/quick-scan` | Limited quick scan |

---

## ⚠️ Disclaimer

* Email breach and online mention features use **simulated/demo data**
* Password checking uses **real breach data (k-anonymity model)**
* This project is intended for **educational purposes only**

---

## 👨‍💻 Author

**Ralph Joel**

---

## ⭐ Contribute

Feel free to fork this repo and improve the project!
