API_BASE = 'http://127.0.0.1:8000';

(async function(){

    const dados = await fetch (`${API_BASE}/buscarProdutos`)
    const transform = await dados.json()


    const divListagem = document.getElementById("central")

    for (const dados of transform) {
        divListagem.innerHTML += ` 
            <div class="item">

                <div class="desc">
                    <h2>${dados[1]}</h2><br>
                    <p class="quant">Quantidade: ${dados[2]}</p>
                </div>

                <p class="preco">Preço: ${dados[3].toFixed(2)}</p>
                

            </div><br><hr>

        `
    }
})();


