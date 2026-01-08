const inputbox = document.querySelector('#input-box')
const listcontainer = document.querySelector('#list-container')
const btnadd = document.querySelector('#btn-add')

btnadd.addEventListener( 'click' ,function addtask() {
    if (inputbox.value === '') {
        alert('Tu dois écrire quelque chose !')
    } else {
        let li = document.createElement('li')
        li.innerHTML = inputbox.value
        listcontainer.append(li)
        let span = document.createElement('span')
        span.innerHTML = '\u00d7'
        li.append(span)
    }
    inputbox.value = ""
    saveData()
})  

listcontainer.addEventListener('click',function(e){
    if (e.target.tagName === "li" ){
        e.target.classList.toggle('checked')
        saveData()
      } else if (e.target.targetName === "SPAN") {
            e.target.parentElement.remove()
            saveData()
    } 
},false)
function saveData() {
    localStorage.setItem("data",listcontainer.innerHTML)
}
function showTask() {
    listcontainer.innerHTML = localStorage.getItem('data')
}
showTask()