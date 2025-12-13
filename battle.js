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

