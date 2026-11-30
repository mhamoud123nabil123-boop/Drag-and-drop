let btn=document.querySelector("#btn")
let inp=document.querySelector("#inp")
let boxs=document.querySelectorAll(".box")
let drag=null


function dragItem() {
    let items=document.querySelectorAll(".item")
    for (let index = 0; index < items.length; index++) {
        items[index].addEventListener("dragstart",function () {
            items[index].style.opacity="0.5"
            items[index].style.boxShadow= "5px 0 20px 0px black"
            drag=items[index]
        })
        items[index].addEventListener("dragend",function () {
            items[index].style.opacity="1"
            items[index].style.boxShadow= "0px 0 0px 0px black"
            drag=null
        })
        for (let index = 0; index < boxs.length; index++) {
            boxs[index].addEventListener("dragover",function (e) {
                this.style.backgroundColor="#080"
                this.style.color="white"
                e.preventDefault()
            })
            boxs[index].addEventListener("dragleave",function () {
                this.style.backgroundColor="white"
                this.style.color="black"
            })
            boxs[index].addEventListener("dragover",function () {
                boxs[index].append(drag)
                this.style.backgroundColor="white"
                this.style.color="black"
            })
        }
    }
}

btn.addEventListener("click",function () {
    if (inp.value !=="") {
        boxs[0].innerHTML+=`
            <p class="item" draggable="true">${inp.value}</p>`
        inp.value=""
    }
    dragItem()
})