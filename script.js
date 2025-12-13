const searchBtn = document.querySelector('#searchBtn')
const pokemonInput = document.querySelector('#pokemonInput')
const resultDiv = document.querySelector('#result')
const favoriteList = document.querySelector('#favoriteList')

document.addEventListener('DOMContentLoaded',()=>{
  renderFavorites()
})

pokemonInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') {
    searchBtn.click()
  }
})

async function handleSearch() {
  const name = pokemonInput.value.trim().toLowerCase()
  if(!name) {
    resultDiv.style.display = 'inline-block'
    resultDiv.innerHTML = "<p>△ポケモン名を入力してください。</p>"
    return
  }
  resultDiv.innerHTML="検索中"
  try {
    const pokemonData = await fetchPokemon(name)
    renderPokemon(pokemonData)
    enableFavoriteButton(pokemonData)
  } catch(err) {
    console.error(err);
    resultDiv.style.display='inline-block'
    resultDiv.innerHTML = `<p>${err.message}</p>`
  }
}

async function fetchPokemon(name) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`)
  if(!res.ok) {
    throw new Error('ポケモンが見つかりませんでした')
  }
  return await res.json()
}

function renderPokemon(data) {
  const types = data.types.map(t => t.type.name).join(",")
  const img = data.sprites?.front_default || "";
  resultDiv.style.display = "inline-block"
  resultDiv.innerHTML = `
    <h2>${data.name}<small>#${data.id}</small></h2>
    ${img ? `<img src=${img} alt=${data.name} />` : ""}
  <p>タイプ ${types}</p>
  <button id="addFavoriteBtn" class="poke-btn"></button>
  `;
}

function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites") || "[]")
}

function saveFavorites(list) {
  localStorage.setItem("favorites", JSON.stringify(list))
}

function enableFavoriteButton(pokemon) {
  const btn = document.getElementById('addFavoriteBtn')
  if(!btn) return;

  btn.addEventListener('click', () => {
    const favorites = getFavorites()
    const updateFavoriteButton = () => {
      btn.classList.add('saved')
      btn.disabled = true
    } 
    if(favorites.some((fav) => fav.id === pokemon.id)) {
      updateFavoriteButton()
      alert('このポケモンはすでにお気に入りに登録されています!')
      return
    }

    favorites.push({
      id: pokemon.id,
      name: pokemon.name,
      img: pokemon.sprites?.front_default || "",
    })
    saveFavorites(favorites)
    renderFavorites()
    updateFavoriteButton()
  })
}

function renderFavorites () {
  const favorites = getFavorites() 
  favoriteList.innerHTML = ""
  if(favorites.length === 0) {
    favoriteList.innerHTML = "<li>まだお気に入りはいません。</li>"
    return
  }

  favorites.forEach((fav) => {
    const li = document.createElement('li')
    li.className='favorite-item'

    const img = document.createElement('img')
    img.src= fav.img || "http://picsum.photos/400"
    img.alt= fav.name

    const text = document.createElement('span')
    text.textContent = `${fav.name}(#${fav.id})`
    const removeBtn = document.createElement('button')
    removeBtn.textContent = '✖ 削除'
    removeBtn.className = "remove-btn"
    removeBtn.addEventListener('click', () => {
      const newFavorites = favorites.filter((f) => f.id !== fav.id)
      saveFavorites(newFavorites)
      renderFavorites()
    })
    li.appendChild(img)
    li.appendChild(text)
    li.appendChild(removeBtn)
    favoriteList.appendChild(li)
  })
}

searchBtn.addEventListener('click', () => {
  handleSearch()
})

//一覧表示(ページネーションの土台)
const pokemonListDiv = document.getElementById('pokemonList')

async function fetchPokemonListOnce(offSet = 0, limit = 20) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offSet}&limit=${limit}`)
  console.log(res);
  if(!res.ok) throw new Error('一覧の取得に失敗しました')
  return await res.json()
}

async function renderListPage(offset=0,limit=20) {
  pokemonListDiv.innerHTML='読み込み中・・・'
  try {
    const data = await fetchPokemonListOnce(offset,limit)
    pokemonListDiv.innerHTML=""
    data.results.forEach((p) => {
      const div = document.createElement('div')
      div.className='list-item'
      div.textContent=p.name
      pokemonListDiv.appendChild(div)
    })
  } catch(e) {
    pokemonListDiv.innerHTML=`<p>✖ ${e.message}</p>`
  }
}

const pagenationDiv = document.getElementById('pagination')
let currentPage = 1
const limit = 20
let totalCount = 0

async function renderListWithPagination(page=1) {
  const offset = (page-1) * limit
  if(totalCount===0) {
    const peek = await fetchPokemonListOnce(0,1)
    totalCount = peek.count || 0
  }
  await renderListPage(offset,limit);
  renderPaginationUI(page)
}

function renderPaginationUI(page) {
  const totalPages = Math.ceil(totalCount/limit)
  pagenationDiv.innerHTML = ""

  const prev = document.createElement('button')
  prev.textContent = '←前へ'
  prev.disabled = page <= 1
  prev.addEventListener('click', () => {
    currentPage = Math.max(1,page-1)
    renderListWithPagination(currentPage)
  })
  pagenationDiv.appendChild(prev)

  // 数字ボタン(現在のページ ±2ページ分)
  const start = Math.max(1, page-2)
  const end = Math.min(totalPages, page+2)
  for(let p = start; p <= end; p++) {
    const btn = document.createElement('button')
    btn.textContent=String(p)
    if(p===page) btn.disabled = true
    btn.addEventListener('click',()=> {
      currentPage = p
      renderListWithPagination(currentPage)
    })
    pagenationDiv.appendChild(btn)
  }

  //Next
  const next = document.createElement('button')
  next.textContent="次へ→"
  next.disabled = page > totalPages
  next.addEventListener('click', ()=> {
    currentPage = Math.min(totalPages, page+1)
    renderListWithPagination(currentPage)
  })
  pagenationDiv.appendChild(next)
}

document.addEventListener('DOMContentLoaded',()=>{
  renderListWithPagination(1)
})

//タイプを検索(簡易版)
const typeSelect = document.getElementById('typeSelect')
const typeResultDiv = document.getElementById('typeResult')

typeSelect.addEventListener('change',async ()=> {
  const type = typeSelect.value
  typeResultDiv.innerHTML=''
  if(!type) return;
  typeResultDiv.innerHtml = "読み込み中...";
  console.log(type);
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`)
    if(!res.ok) throw new Error('タイプ取得に失敗しました。')
    const data = await res.json()
  // data.pokemonは{ pokemon; {name,uul},slot }の配列
  console.log(data);
  const list = data.pokemon.slice(0,24)
  typeResultDiv.innerHTML=''
  list.forEach((entry) => {
    const div = document.createElement('div')
    div.className='list-item'
    div.textContent=entry.pokemon.name
    typeResultDiv.appendChild(div)
  })
  } catch(e) {
    typeResultDiv.innerHTML = `<p>✖${e.message}</p>`
  }
})
