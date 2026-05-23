from flask import Flask, request, jsonify
from flask_cors import CORS


app = Flask(__name__)
CORS(app)
# In-memory database
accounts = {}
account_id = 1

@app.route("/")
def home():
    return "Banking backend is running"

@app.route("/create-account", methods=["POST"])
def create_account():
    global account_id
    data = request.json

    if not data or "name" not in data:
        return jsonify({"error": "Name is required"}), 400

    accounts[account_id] = {
        "name": data["name"],
        "balance": data.get("balance", 0)
    }

    response = {
        "message": "Account created",
        "accountId": account_id
    }

    account_id += 1
    return jsonify(response)

@app.route("/balance/<int:aid>")
def check_balance(aid):
    if aid not in accounts:
        return jsonify({"error": "Account not found"}), 404

    return jsonify({"balance": accounts[aid]["balance"]})

@app.route("/deposit", methods=["POST"])
def deposit():
    data = request.json
    aid = data.get("id")
    amount = data.get("amount")

    if aid not in accounts:
        return jsonify({"error": "Account not found"}), 404

    accounts[aid]["balance"] += amount
    return jsonify({"message": "Amount deposited"})

@app.route("/withdraw", methods=["POST"])
def withdraw():
    data = request.json
    aid = data.get("id")
    amount = data.get("amount")

    if aid not in accounts:
        return jsonify({"error": "Account not found"}), 404

    if accounts[aid]["balance"] < amount:
        return jsonify({"error": "Insufficient balance"}), 400

    accounts[aid]["balance"] -= amount
    return jsonify({"message": "Amount withdrawn"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=3000)
