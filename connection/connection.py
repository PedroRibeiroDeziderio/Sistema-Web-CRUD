import mysql.connector


#estabelece a conexão com o banco
conection = mysql.connector.connect(
    host="127.0.0.1",
    port=3306,
    user="root",
    password="pe25032010",
    database="estoque"
)

if conection.is_connected():
    print("Conectado!")

def busca_dados():
    try:
        curse = conection.cursor()

        curse.execute("SELECT * FROM produtos")

        resultado = curse.fetchall()

        return resultado

    except mysql.connector.Error as e:
        print(f"Algo deu errado, confira o erro: {e}")


