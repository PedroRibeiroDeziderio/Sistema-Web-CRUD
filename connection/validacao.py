from pydantic import BaseModel


class prod(BaseModel):
    nome: str
    quantidade: int
    preco: float

produtoNEW = prod(nome='Farinha', quantidade=10, preco=12.25)

assert produtoNEW.nome == 'Farinha'
assert produtoNEW.quantidade == 10
assert produtoNEW.preco == 12.25

assert isinstance(produtoNEW.nome , str)


print(produtoNEW.nome)
