const API_KEY = "81f3995a"

const btn_search = document.getElementById("btn-search")
const input_search = document.getElementById("input_search")
const mensagem = document.getElementById("mensagem")
const resultados = document.getElementById("resultados")

const criarCard = (filme) => {
    const card = document.createElement("div")
    card.className = "card"

    const imagem = filme.Poster !== "N/A" ? filme.Poster : ""
    const tipo = filme.Type === "movie" ? "Filme" : filme.Type === "series" ? "Série" : filme.Type

    card.innerHTML =
        `<img src="${imagem}" alt="Pôster de ${filme.Title}">
        <div class="card-info">
            <h3>${filme.Title}</h3>
            <p>Ano: ${filme.Year}</p>
            <p>${tipo}</p>
        </div>`

    return card
}

const searchMovie = (filme) => {
    mensagem.innerText = "Buscando..."
    resultados.innerHTML = ""

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(filme)}`)
        .then((res) => res.json())
        .then((data) => {
            console.log(data)

            if (data.Response === "False") {
                mensagem.innerText = "Não encontrado"
                return
            }

            mensagem.innerText = ""
            data.Search.forEach((item) => {
                resultados.appendChild(criarCard(item))
            })
        })
        .catch((err) => {
            mensagem.innerText = "Erro ao buscar. Tente de novo."
        })
}

btn_search.addEventListener("click", (e) => {
    e.preventDefault()
    const termo = input_search.value.trim()

    if (termo === "") {
        mensagem.innerText = "Digite um nome para buscar."
        return
    }

    searchMovie(termo)
})