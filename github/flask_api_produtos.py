import json
import os
import uuid
from pathlib import Path

from flask import Blueprint, current_app, jsonify, request, send_from_directory, session
from werkzeug.utils import secure_filename

produtos_api = Blueprint("produtos_api", __name__)

EXTENSOES_PERMITIDAS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


def _caminhos():
    pasta_uploads = Path(current_app.root_path) / "uploads"
    arquivo_json = Path(current_app.root_path) / "produtos.json"
    pasta_uploads.mkdir(parents=True, exist_ok=True)

    if not arquivo_json.exists():
        arquivo_json.write_text("[]", encoding="utf-8")

    return pasta_uploads, arquivo_json


def _ler_produtos(arquivo_json):
    try:
        return json.loads(arquivo_json.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return []


@produtos_api.get("/api/produtos")
def listar_produtos():
    _, arquivo_json = _caminhos()
    return jsonify(_ler_produtos(arquivo_json))


@produtos_api.post("/api/produtos")
def cadastrar_produto():
    # Ajuste "logado" se sua aplicação usa outro nome de sessão.
    if not session.get("logado"):
        return jsonify({"erro": "Faça login antes de cadastrar produtos."}), 401

    nome = request.form.get("nome", "").strip()
    categoria = request.form.get("categoria", "").strip()
    descricao = request.form.get("descricao", "").strip()
    preco_texto = request.form.get("preco", "").strip()
    imagem = request.files.get("imagem")

    if not nome or not categoria or not preco_texto or imagem is None:
        return jsonify({"erro": "Preencha nome, categoria, preço e imagem."}), 400

    try:
        preco = float(preco_texto.replace(",", "."))
        if preco <= 0:
            raise ValueError
    except ValueError:
        return jsonify({"erro": "Informe um preço válido."}), 400

    nome_seguro = secure_filename(imagem.filename or "")
    extensao = Path(nome_seguro).suffix.lower()

    if not nome_seguro or extensao not in EXTENSOES_PERMITIDAS:
        return jsonify({"erro": "Use uma imagem JPG, PNG, WEBP ou GIF."}), 400

    pasta_uploads, arquivo_json = _caminhos()
    nome_final = f"{uuid.uuid4().hex}{extensao}"
    imagem.save(pasta_uploads / nome_final)

    produto = {
        "id": uuid.uuid4().hex,
        "nome": nome,
        "categoria": categoria,
        "descricao": descricao,
        "preco": preco,
        "imagem": f"/uploads/{nome_final}",
        "specs": [],
        "ergonomia": ""
    }

    produtos = _ler_produtos(arquivo_json)
    produtos.append(produto)
    arquivo_json.write_text(
        json.dumps(produtos, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    return jsonify({
        "mensagem": "Produto cadastrado com sucesso!",
        "produto": produto
    }), 201


@produtos_api.get("/uploads/<path:nome>")
def servir_imagem_produto(nome):
    pasta_uploads, _ = _caminhos()
    return send_from_directory(pasta_uploads, nome)
