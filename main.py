from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware


#criando aplicacao fastapi
app = FastAPI()

#configuração do cors
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def ola():
    return "Bem vindo Pedro"


from connection.connection import busca_dados
@app.get("/buscarProdutos")
def busca():
    return busca_dados()


from functions.criarProd import criacao
@app.post("/cadastrarProduto")
def cadastrar_produto(dados: dict = Body(...)):
    return criacao(dados)
