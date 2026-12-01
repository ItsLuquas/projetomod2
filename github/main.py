from flask import Flask
from flask_cors import CORS

from auth_api import auth_api
from flask_api_produtos import produtos_api

app = Flask(__name__)

app.secret_key = "devdock-chave-local"

CORS(
    app,
    origins=["http://localhost:5173"],
    supports_credentials=True,
)

app.register_blueprint(produtos_api)
app.register_blueprint(auth_api)


@app.route("/")
def inicio():
    return "Flask do DevDock está funcionando!"


if __name__ == "__main__":
    app.run(debug=True, port=5000)