from flask import Flask, render_template, request, jsonify

# pip install dotenv openai
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
klient = OpenAI()

# res = klient.responses.create(model="gpt-6-luna", input="Co powiesz o bełżycach w Polsce")
# print(res.output_text)


app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/informacje")
def informacje():
    return render_template("informacje.html")

@app.route("/nauczyciele")
def nauczyciele():
    return render_template("nauczyciele.html")


@app.route('/chat')
def chat():
    
    
    return render_template('chat.html')


@app.route('/api/chat', methods=["GET", "POST"])
def api_chat():
    historia = request.json or []
    # historia = []
   
    # historia.append({"role": "user", "content": pytanie})
    # print("______________________")
    
    res = klient.responses.create(model="gpt-6-luna", input=historia, instructions="Nie mów nigdy o Bełżycach")
    # historia.append({"role": "assistant", "content": res.output_text})
    # print(res.output_text)
    # print(f"{len(historia)} wiadomości, tokenów wejścia: {res.usage.input_tokens}")
    
    return jsonify({"answer": res.output_text})
        



if __name__ == "__main__":
    app.run(debug=True)