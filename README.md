# 📝 Task Manager with AI Assistant

A simple **task management web app** built with **React** that integrates an **AI assistant**.
You can manage tasks manually or ask the AI to do it for you.

---

## 🚀 Features

* ✅ **Add, complete, and delete tasks** manually
* 🤖 **AI Assistant** to manage tasks with natural language commands

  * Example: *"Add sleep to my task list"*
* 💬 **Chat interface** with chat bubbles (user vs AI)
* 🎨 Modern **UI with gradient background** (black → red → sunset)
* 🔄 **Auto-scrolling chat box** (no need to scroll manually)
* ⚡ Prevents **duplicate tasks**
* 📂 Clean two-column layout:

  * **Left:** Task list
  * **Right:** AI assistant

---

## 📦 Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/task-ai-assistant.git
   cd task-ai-assistant
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open your browser at:

   ```
   http://localhost:3000
   ```

---

## 🖥️ Usage

### Manual Task Management

* Type a task in the input field under **My Tasks**
* Press **Enter** or click **Add Task**
* Mark tasks as **Complete** or **Delete** them

### AI Assistant

* Type commands in the **AI Assistant** chatbox
* Example commands:

  * `add sleep to my task list`
  * `delete task 2`
  * `complete task 1`
  * `view my tasks`
* The AI will respond in the chat with confirmations or task listings

---

## 🎨 UI & Styling

* **Tasks Column**: Clean white panel with task list
* **AI Column**: Dark gradient (black → red → sunset)
* **Chat bubbles**:

  * 🟥 **User messages** → Crimson bubbles, right-aligned
  * ⚫ **AI messages** → Dark red/black bubbles, left-aligned
* **Auto-scroll**: Chat box automatically scrolls when new messages appear

---

## 🛠️ Tech Stack

* [React](https://reactjs.org/) (Frontend framework)
* CSS (Styling, gradients, chat bubbles)
* Local API handlers (`getTasks`, `addTask`, `completeTask`, `deleteTask`, `sendAiCommand`)

---

## 📌 Project Structure

```
src/
 ├── api/
 │   └── tasks.js       # API functions for tasks + AI
 ├── styles/
 │   └── App.css        # Styling (tasks, AI assistant, layout)
 ├── App.jsx            # Main application
 └── index.js           # React entry point
```

---

## 🧩 Future Improvements

* Persistent tasks (database or localStorage)
* More advanced natural language AI commands
* Dark mode toggle
* Mobile responsive layout

---

## 📜 License

This project is open-source and available under the **MIT License**.
