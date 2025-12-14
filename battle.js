console.log('battle.js active');
const tabButtons = document.querySelectorAll('.tab-btn')
const tabContents = document.querySelectorAll('.tab-content')

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    //すべてのタブから、activeを外す
    tabButtons.forEach((b) => b.classList.remove('active'))
    tabContents.forEach((c) => c.classList.remove('active'))

    //クリックしたタブだけ、activeにする
    btn.classList.add('active')
    const targetId = btn.dataset.tab
    document.getElementById(`tab-${targetId}`).classList.add('active')
  })
})

const player = {
  name: "フシギダネ",
  hp: 100,
  maxHp: 100,
  moves: [
    {name:"たいあたり", power:10},
    {name:"つるのムチ", power:15}
  ]
}

const enemy = {
  name: "ピカチュウ",
  hp: 100,
  maxHp: 100,
  moves:[
    {name: "でんきショック", power: 1},
    {name: "たいあたり", power: 10}
  ]
}

//ステータスをUIに反映する関数
function updateUI(){
  document.querySelector('.player h3').textContent = player.name
  document.querySelector('.player .hp').computedStyleMap.width = (player.hp/player.maxHp) * 100 + "%"

  //敵
  document.querySelector('.enemy h3').textContent = enemy.name
  document.querySelector('.enemy .hp').style.width = (enemy.hp/enemy.maxHp) * 100 + '%'
}

//初期表示
updateUI()