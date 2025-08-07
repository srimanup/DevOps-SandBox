from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2

app = Flask(__name__)
CORS(app)

conn = psycopg2.connect(database="twitter_clone", user="postgres", password="postgres", host="localhost", port="5432")
cur = conn.cursor()

@app.route("/tweets", methods=["GET"])
def get_tweets():
    cur.execute("SELECT username, text FROM tweets ORDER BY id DESC")
    rows = cur.fetchall()
    return jsonify([{"username": r[0], "text": r[1]} for r in rows])

@app.route("/tweets", methods=["POST"])
def post_tweet():
    data = request.get_json()
    cur.execute("INSERT INTO tweets (username, text) VALUES (%s, %s)", (data["username"], data["text"]))
    conn.commit()
    return jsonify({"message": "Tweet added"}), 201

if __name__ == "__main__":
    app.run(port=5000)