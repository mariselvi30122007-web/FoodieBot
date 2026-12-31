from flask import Flask, render_template, request, jsonify
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)

api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=api_key) if api_key else None

MENU = """
Pizza - Rs. 199
Burger - Rs. 99
Sandwich - Rs. 79
Pasta - Rs. 149
French Fries - Rs. 89
"""

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "").strip()

    if not message:
        return jsonify({"reply": "Please enter a message."}), 400

    if client is None:
        return jsonify({
            "reply": "AI is not connected yet. Please configure the API key."
        }), 503

    try:
        response = client.responses.create(
            model="gpt-6.3-astra",
            instructions=(
                "You are FoodieBot, a friendly food ordering assistant. "
                "Answer questions about this menu only. "
                "Do not invent prices or claim an order was placed. "
                "Menu:\n" + MENU
            ),
            input=message
        )

        return jsonify({"reply": response.output_text})

    except Exception as error:
        print("API error:", error)
        return jsonify({
            "reply": "Sorry! Please try again later."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)