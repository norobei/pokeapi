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
    {name:"たいあたり", power:10, accuracy: 1.0, type: 'nomal'},
    {name:"つるのムチ", power:15, accuracy: 0.9, type: 'grass'},
  ]
}

const enemy = {
  name: "ピカチュウ",
  hp: 100,
  maxHp: 100,
  moves:[
    {name: "でんきショック", power: 1,accuracy: 0.95, type: 'electric'},
    {name: "たいあたり", power: 10,accuracy: 1.0, type: 'nomal'},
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

function attack(move, attaker, defender, defenderType, hpId, barId) {
  const {damage,message} = calculateDamage(move,attaker.type,defenderType)
  defender.hp -= damage
  if(defender.hp<0) defender.hp=0
  updateUI()

  //攻撃メッセージを表示(仮にalert)
  alert(message)
  //勝敗判定
  if(defender.hp===0) {
    checkWinLose()
  }
}

function playerAttack(move) {
  attack(move,player,enemy,"electric","enemyHp","enemyHpBar")
  if(enemy.hp>0) {
    setTimeout(enemyAttack,800)
  }
}

function enemyAttack(){
  const enemyMove = enemy.moves[Math.floor(Math.random()*enemy.moves.length)]
  attack(enemyMove, enemy,player,"grass","playerHp","playerHpBar")
}

//勝敗判定でゲームを終了
function checkWinLose(){
  if(enemy.hp===0) {
    alert('勝利しました')
    endBattle()
  } else if(player.hp===0) {
    alert('負けてしましました')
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
    playerAttack(player.moves[index])
  })
})

//タイプ相性表
const typeChart = {
  grass:{electric: 1, grass: 0.5, nomal:1 },
  electric:{grass: 1, electric: 0.5, nomal:1 },
  nomal:{grass: 1,electric: 1, nomal:1 },
}

//ダメージ計算
function calculateDamage(move,attackerType, defenderType) {
  let damage = move.power

  //命中率判定
  if(Math.random()>move.accuracy) {
    return {damage: 0, message: `${move.name}は外れた！`}
  }
  //急所判定
  let critical = false
  if(Math.random()<0.1) {
    damage *= 2
    critical = true
  }
  const multiplier = typeChart[move.type]?.[defenderType] || 1;
  damage = Math.floor(damage * multiplier)

  let message = `${move.name}を繰り出した!`
  if(critical) message += '急所にあたった！'
  if(multiplier>1) message += '効果は抜群だ！'
  if(multiplier<1) message += '効果はいまひとつのようだ。'

  return {damage, message}
}