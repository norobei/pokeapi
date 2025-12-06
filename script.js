async function getPokemon() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  const data = await response.json()
  console.log(response);
  console.log(data);
  console.log('名前', data.name);
  console.log('番号', data.id);
  console.log('タイプ', data.types[0].type.name);
  console.log('画像url;', data.sprites.front_default);
  

}
getPokemon()