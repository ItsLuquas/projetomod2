import json
from pathlib import Path
from flask import Blueprint, current_app, jsonify, request, session
from werkzeug.security import check_password_hash, generate_password_hash

auth_api = Blueprint("auth_api", __name__)


def _arquivo_usuarios():
    caminho = Path(current_app.root_path) / "usuarios.json"
    if not caminho.exists():
        caminho.write_text("[]", encoding="utf-8")
    return caminho


def _ler_usuarios():
    try:
        return json.loads(_arquivo_usuarios().read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return []


@auth_api.post("/api/cadastro")
def cadastrar():
    dados = request.get_json(silent=True) or {}
    usuario = str(dados.get("usuario", "")).strip()
    senha = str(dados.get("senha", ""))

    if not usuario or not senha:
        return jsonify({"erro": "Informe usuário e senha."}), 400

    usuarios = _ler_usuarios()
    if any(u.get("usuario", "").lower() == usuario.lower() for u in usuarios):
        return jsonify({"erro": "Usuário já existe."}), 409

    usuarios.append({
        "usuario": usuario,
        "senha_hash": generate_password_hash(senha),
        "pode_cadastrar": True,
    })

    _arquivo_usuarios().write_text(
        json.dumps(usuarios, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    return jsonify({"mensagem": "Cadastro realizado com sucesso!"}), 201


@auth_api.post("/api/login")
def login():
    dados = request.get_json(silent=True) or {}
    usuario = str(dados.get("usuario", "")).strip()
    senha = str(dados.get("senha", ""))

    if not usuario or not senha:
        return jsonify({"erro": "Informe usuário e senha."}), 400

    usuarios = _ler_usuarios()
    encontrado = next(
        (u for u in usuarios if u.get("usuario", "").lower() == usuario.lower()),
        None,
    )

    if not encontrado or not check_password_hash(encontrado.get("senha_hash", ""), senha):
        return jsonify({"erro": "Usuário ou senha inválidos."}), 401

    session["logado"] = True
    session["usuario"] = encontrado["usuario"]
    pode_cadastrar = bool(encontrado.get("pode_cadastrar", False))

    return jsonify({
        "mensagem": "Login realizado com sucesso!",
        "usuario": encontrado["usuario"],
        "pode_cadastrar": pode_cadastrar,
    })

@auth_api.get("/api/sessao")
def verificar_sessao():
    return jsonify({
        "logado": bool(session.get("logado", False)),
        "usuario": session.get("usuario", ""),
    })


@auth_api.post("/api/logout")
def logout():
    session.clear()
    return jsonify({"mensagem": "Logout realizado com sucesso!"})