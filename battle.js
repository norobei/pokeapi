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
  document.querySelector('.player .hp').style.width = (player.hp/player.maxHp) * 100 + "%"

  //敵
  document.querySelector('.enemy h3').textContent = enemy.name
  document.querySelector('.enemy .hp').style.width = (enemy.hp/enemy.maxHp) * 100 + '%'
}

//初期表示
updateUI()

function attack(move) {
  enemy.hp -= move.power
  if(enemy.hp < 0) enemy.hp = 0
  updateUI()
  //勝敗判定
  if(enemy.hp===0) {
    alert('勝利しました')
    endBattle()
    return
  }
  
  //敵の反撃
  const enemyMove = enemy.moves[Math.floor(Math.random()*enemy.moves.length)]
  player.hp -= enemyMove.power
  if(player.hp<0) player.hp=0
  updateUI()
  if(player.hp===0) {
    alert('負けてしまいました')
    endBattle()
  }
}

//バトル終了時の処理
function endBattle(){
  document.querySelectorAll('.move-btn').forEach((btn)=>{
    btn.disabed=true
  })

  document.getElementById('resetBtn').style.display='inline-block'
}

//リセット処理
function resetBattle(){
  //HPを全回復
  player.hp=player.maxHp
  enemy.hp=enemy.maxHp
  updateUI()
  document.querySelectorAll('.move-btn').forEach((btn)=>{
    btn.disabed=false
  })
  document.getElementById('resetBtn').style.display='none'
}

document.getElementById('resetBtn').addEventListener('click',resetBattle)

//技ボタンにイベントを設定
document.querySelectorAll('.move-btn').forEach((btn, index)=>{
  btn.textContent=player.moves[index].name
  btn.addEventListener('click',()=>{
    attack(player.moves[index])
  })
})