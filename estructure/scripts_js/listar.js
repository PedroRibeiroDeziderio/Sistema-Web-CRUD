API_BASE = "http://127.0.0.1:8000";

(async function exibir(){

    try {
        const busca_dados = await fetch(`${API_BASE}/buscarProdutos`)  
        const dados_json = await busca_dados.json()

        console.log("RESPOSTA HTTP: " + busca_dados.status)
        console.log(dados_json)
        

        const div = document.getElementById("central");

        for (const info of dados_json) {
            div.innerHTML += `
            
                <div class="item">

                    <div class="desc">
                        <h2>${info[1]}</h2><br>
                        <p class="quant">Quantidade: ${info[2]}</p>
                    </div>

                    <p class="preco">Preço: ${info[3].toFixed(2)}</p>

                </div><br><hr>

            `;
        };
    }

    catch (erro){
        console.log("erro")
        /*
        console.log(erro.name)
        console.log(erro.message)
        console.log(erro.stack)
        console.log(erro.instanceof)
        */
    }
        

})();