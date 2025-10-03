var task =document.querySelector('#task')
var btn =document.querySelector('#btn')
var list =document.querySelector('#list')



btn.addEventListener('click',()=>{
    if(task.value===''){
        alert('Task is requried!!!')
        return
    }
    let taskData =task.value
    var listItem =document.createElement('li')
   
    var iconItem =document.createElement('i')
    iconItem.classList.add('ri-circle-line')

    iconItem.addEventListener('click',()=>{
        if(iconItem.classList.contains('ri-circle-line')){
            iconItem.classList.remove('ri-circle-line')
            iconItem.classList.add('ri-checkbox-circle-line')
        } else if(iconItem.classList.contains('ri-checkbox-circle-line')){
            iconItem.classList.remove('ri-checkbox-circle-line')
            iconItem.classList.add('ri-circle-line')
        }  
        taskDiv.classList.toggle('checked')  
    })






    var paraItem = document.createElement('p')
    paraItem.innerHTML=taskData

    var taskDiv=document.createElement('div')
    taskDiv.classList.add('task-item')

    taskDiv.append(iconItem)
    taskDiv.append(paraItem)


    listItem.append(taskDiv)

    var deleteIcon=document.createElement('i')
    deleteIcon.classList.add('ri-delete-bin-5-fill')
    listItem.append(deleteIcon)

    deleteIcon.addEventListener('click',()=>{
        listItem.remove()
    })


    list.append(listItem)
    task.value=''


})