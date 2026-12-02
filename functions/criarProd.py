import mysql.connector

from connection.connection import conection

def criacao(dados: dict):
    try:
        #Só para fins de teste, mudar de lugar depois
        nome = dados.get("nome_do_item")
        quantidade = dados.get("quantidade_do_item")
        preco = dados.get("preco_do_item")

        print(dados)

        conexao = conection

        curse = conexao.cursor()

        curse.execute(
            'INSERT INTO produtos(nome, quantidade, preco) VALUES (%s, %s, %s)', (nome, quantidade, preco)
        )

        conexao.commit()

    except mysql.connector.Error as erro:
        print("ERRO:", erro)
