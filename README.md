# 🤖 Virtual Assistant (MERN + AI + Voice)

An AI-powered Virtual Assistant built using the MERN stack that supports **voice commands, real-time chat, and personalized user experience**.
The assistant can understand user queries using AI and respond intelligently with both **text and speech**.

---

## 🚀 Live Demo

[🔗 https://virtualassistance-frontend.onrender.com
](https://virtualassistance-frontend.onrender.com/signup)
---

## 📌 Features

* 🔐 **User Authentication**

  * Secure signup/login using JWT and bcrypt
  * Protected routes with middleware

* 🎤 **Voice Interaction**

  * Speech-to-Text using Web Speech API
  * Text-to-Speech for assistant responses

* 🧠 **AI-Powered Responses**

  * Integrated Gemini API for intelligent responses
  * Structured JSON-based response handling

* 🎨 **Customization**

  * Avatar selection and personalization
  * Image upload using Multer + Cloudinary

* 💬 **Chat Interface**

  * Real-time conversational UI
  * Intent-based command handling

* ⚡ **Performance & UX**

  * Responsive design using React + Tailwind CSS
  * Smooth onboarding flow (Signup → Customize → Chat)

---

## 🛠️ Tech Stack

### Frontend
* React.js
* Tailwind CSS
* Context API

### Backend
* Node.js
* Express.js
* MongoDB
* Mongoose

### APIs & Services

* Gemini API (AI responses)
* Web Speech API
* Google Speech-to-Text
* Cloudinary (image upload)

---

## 🔄 Application Flow

1. User signs up / logs in
2. JWT token is generated and stored
3. User customizes avatar
4. User interacts with assistant via text/voice
5. Query is sent to backend
6. Backend sends prompt to Gemini API
7. AI returns structured response
8. Response is displayed to user

---

## 🧾 Example JSON Response

```json
{
  "intent": "open_website",
  "input": "Open YouTube",
  "response": "Opening YouTube for you"
}
```

---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo

# Navigate to project
cd your-repo

# Install dependencies
npm install

# Start backend
npm run server

# Start frontend
npm start
```

---

## 🔐 Environment Variables

Create a `.env` file and add:

```
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_api_key
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

---

## 🧠 Key Learnings

* Implemented JWT-based authentication
* Integrated AI APIs with structured prompts
* Built voice-enabled applications
* Designed scalable MERN architecture
* Managed global state using Context API

---

## 🔮 Future Enhancements

* 🤖 Advanced AI memory & context awareness
* 🌍 Multi-language support
* 📱 Mobile app version
* 🔊 Wake-word voice activation

---

## 👨‍💻 Author

**Krishna Yadav**
📧 Feel free to connect and explore the project!

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!
