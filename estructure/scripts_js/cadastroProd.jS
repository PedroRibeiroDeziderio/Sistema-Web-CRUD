const btn_cad = document.getElementById("btn_cadastrar")

const API_BASE = "http://127.0.0.1:8000";

btn_cad.addEventListener('click', () => {

    (async function() {

        const nomeItem = document.getElementById("NomeItem").value.toString()
        const quantidadeItem = parseInt(document.getElementById("QuantidadeItem").value)
        const precoItem = parseFloat(document.getElementById("PrecoItem").value)

        const infos = {
                nome_do_item: nomeItem,
                quantidade_do_item: quantidadeItem,
                preco_do_item: precoItem
            }


        const cad = await fetch(`${API_BASE}/cadastrarProduto`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(infos)
        })

        .then(response => {
            if (response.ok){
                alert("Cadastrado, olhe o BD!")
            }
            console.log(infos)
        });

    })();
        

});