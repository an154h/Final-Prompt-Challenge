from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tasks = []
task_id_counter = 1

# View all tasks
@app.route("/tasks", methods=["GET"])
def view_tasks():
    return jsonify(tasks)

# Add a task
@app.route("/tasks", methods=["POST"])
def add_task():
    global task_id_counter
    data = request.json
    description = data.get("description")
    if any(t["description"] == description for t in tasks):
        return jsonify({"error": "Task already exists"}), 400
    task = {"id": task_id_counter, "description": description, "completed": False}
    tasks.append(task)
    task_id_counter += 1
    return jsonify(task), 201

# Complete a task
@app.route("/tasks/<int:task_id>", methods=["PUT"])
def complete_task(task_id):
    for task in tasks:
        if task["id"] == task_id:
            task["completed"] = True
            return jsonify(task)
    return jsonify({"error": "Task not found"}), 404

# Delete a task
@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    global tasks
    tasks = [task for task in tasks if task["id"] != task_id]
    return jsonify({"message": "Task deleted"})

# AI assistant
@app.route("/ai", methods=["POST"])
def ai_assistant():
    global task_id_counter, tasks
    data = request.json
    user_message = data.get("message", "").lower()

    # Add task
    if user_message.startswith("add "):
        description = user_message.replace("add", "", 1).strip()
        if description:
            task = {"id": task_id_counter, "description": description, "completed": False}
            tasks.append(task)
            task_id_counter += 1
            return jsonify({"function": "addTask", "task": task})

    # Complete task
    if "complete" in user_message:
        for task in tasks:
            if task["description"].lower() in user_message:
                task["completed"] = True
                return jsonify({"function": "completeTask", "task": task})

    # Delete task
    if "delete" in user_message or "remove" in user_message:
        for task in tasks:
            if task["description"].lower() in user_message:
                tasks = [t for t in tasks if t["id"] != task["id"]]
                return jsonify({"function": "deleteTask", "task_id": task["id"]})

    # View tasks
    if "show" in user_message or "list" in user_message or "view" in user_message:
        return jsonify({"function": "viewTasks", "tasks": tasks})

    # Greeting
    if "hello" in user_message or "hi" in user_message:
        return jsonify({"function": "chat", "response": "Hello! How can I help with your tasks?"})

    return jsonify({"error": "I didn't understand that."})


if __name__ == "__main__":
    app.run(debug=True)
