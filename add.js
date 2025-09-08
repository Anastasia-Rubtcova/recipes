// const GET_URL = 'https://dummyjson.com/recipes'
// let currentEditProduct = null
// let currentEditItem = null
// const modalDelete = document.getElementById('modalDelete')
// const cancelButton = document.getElementById('cancel-button')
// const deleteButton = document.getElementById('delete-button')
// const modalContentSvg = document.querySelector(".modal-content-svg")

// modalContentSvg.addEventListener("click", () => {
//     modalDelete.style.display = "none"
//     currentEditProduct = null
//     currentEditItem = null
// })


// deleteButton.addEventListener("click", () => {
//     if (currentEditProduct && currentEditItem) {
//         deleteData(currentEditProduct.id);
//         currentEditItem.remove()
//     }

//     modalDelete.style.display = "none"
//     console.log("the recept has been deleted")
//     currentEditProduct = null
//     currentEditItem = null
// })

// cancelButton.addEventListener("click", () => {
//     modalDelete.style.display = "none"
//     currentEditProduct = null
//     currentEditItem = null
// })

// function getData() {
//     axios.get(GET_URL)
//         .then(response => {
//             console.log(response)
//             response.data.recipes.forEach((product, index, array) => {
//                 const list = document.getElementById("list")
//                 const item = document.createElement("li")
//                 item.classList.add("item")
//                 console.log(product)
//                 const name = document.createElement("h2")
//                 name.classList.add("h2")
//                 name.textContent = product.name

//                 const dropdown = document.createElement("div")
//                 dropdown.classList.add("dropdown")
//                 const dropdowncont1 = document.createElement("div")
//                 dropdowncont1.classList.add("dropdowncont1")
//                 const dropdowncont2 = document.createElement("div")

//                 const ingrBtn = document.createElement("button")
//                 ingrBtn.textContent = "ingredients"
//                 ingrBtn.classList.add("dropbtn")


//                 const ingr = document.createElement("ul")
//                 ingr.classList.add("dropdown-content")
//                 const ingredients = product.ingredients;
//                 for (let i = 0; i < ingredients.length; i++) {
//                     const ingredient = document.createElement('li')
//                     ingredient.textContent = ingredients[i]
//                     ingr.appendChild(ingredient)
//                 }

//                 ingrBtn.addEventListener("click", () => {
//                     if (ingr.classList.contains("show")) {
//                         ingr.classList.remove("show")
//                     } else {
//                         ingr.classList.add("show")
//                     }
//                 })

//                 dropdown.append(ingrBtn, ingr)

//                 const img = document.createElement("img")
//                 img.classList.add("img")
//                 img.src = product.image
//                 img.alt = product.name


//                 const detBtn = document.createElement("button")
//                 detBtn.textContent = "details"
//                 detBtn.classList.add("dropbtn")


//                 const det = document.createElement("div")
//                 det.classList.add("dropdown-content")
//                 const cont1 = document.createElement("span")
//                 cont1.textContent = `calories: ${product.caloriesPerServing}`
//                 const cont2 = document.createElement("span")
//                 cont2.textContent = `cook time: ${product.cookTimeMinutes} minutes`
//                 const cont3 = document.createElement("span")
//                 cont3.textContent = `cuisine: ${product.cuisine}`
//                 const cont4 = document.createElement("span")
//                 cont4.textContent = `difficulty: ${product.difficulty}`
//                 det.append(cont1, cont2, cont3, cont4)


//                 detBtn.addEventListener("click", () => {
//                     if (det.classList.contains("show") || det.classList.contains("det")) {
//                         det.classList.remove("show")
//                         det.classList.remove("det")
//                     } else {
//                         det.classList.add("show")
//                         det.classList.add("det")
//                     }
//                 })

//                 dropdowncont1.append(ingrBtn, ingr)
//                 dropdowncont2.append(detBtn, det)

//                 dropdown.append(dropdowncont1, dropdowncont2)



//                 const btnContainer = document.createElement("div")
//                 btnContainer.classList.add("btn-container")

//                 const editDataBtn = document.createElement("button")
//                 editDataBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-pencil-square" viewBox="0 0 16 16">
//   <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
//   <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"/>
// </svg>`
//                 editDataBtn.classList.add("icon-edit")
//                 editDataBtn.classList.add("icon")
//                 editDataBtn.addEventListener("click", () => {
//                     openModalEdit(item, product)
//                 })


//                 const deleteDataBtn = document.createElement("button")
//                 deleteDataBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
//   <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5Zm-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5ZM4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06Zm6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528ZM8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5Z"/>
// </svg>`
//                 deleteDataBtn.classList.add("icon-delete")
//                 deleteDataBtn.classList.add("icon")
//                 deleteDataBtn.addEventListener("click", () => {
//                     currentEditProduct = product
//                     currentEditItem = item
//                     modalDelete.style.display = "block"
//                 })


//                 btnContainer.append(deleteDataBtn, editDataBtn)



//                 const recept = document.createElement("div")
//                 recept.classList.add("recept")
//                 const instructions = product.instructions;
//                 for (let i = 0; i < instructions.length; i++) {
//                     const instruction = document.createElement('span')
//                     instruction.textContent = `${i + 1}. ${instructions[i]}`
//                     recept.appendChild(instruction)
//                 }



//                 const infContainer = document.createElement("div")
//                 infContainer.append(name, dropdown, btnContainer)
//                 infContainer.classList.add("inf-container")

//                 const itemContainer = document.createElement("div")
//                 itemContainer.append(img, infContainer)
//                 itemContainer.classList.add("item-container")

//                 item.append(itemContainer, recept)
//                 list.appendChild(item)
//             })
//         })


// }

function deleteData(id) {
    axios
        .delete(`${GET_URL}/${id}`)
        .then((res) => console.log(`удалён: ${res.data}`))
}

function editData(id, item) {
    axios
        .put(`${GET_URL}/${id}`, item)
        .then((response) => {
            console.log(response.data)
            updateReceptItem(currentEditItem, response.data)
        })
}

function updateReceptItem(item, product) {
    const nameElem = item.querySelector(".h2")
    nameElem.textContent = product.name
}

// function openModalEdit(item, product) {
//     currentEditProduct = product
//     currentEditItem = item
//     const modalEdit = document.createElement('div') 
//     modalEdit.id = "modalEdit"
//     modalEdit.classList.add("modal")
//     modalEdit.style.display = "block"

//     const modalContent = document.createElement('div') 
//     modalContent.classList.add("modal-content")

//     const contentSvg = document.createElement('button') 
//     contentSvg.id = "content-svg"
//     contentSvg.classList.add("modal-content-svg")
//     contentSvg.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
//         stroke="currentColor" stroke - width="2" stroke - linecap="round" stroke - linejoin="round"
//     class="feather feather-x" >
//                 <line x1="18" y1="6" x2="6" y2="18" />
//                 <line x1="6" y1="6" x2="18" y2="18" />
//              </svg >`

//     const modalContentTitle = document.createElement('h2')
//     modalContentTitle.classList.add("modal-content-title")
//     modalContentTitle.textContent = "Edit"

//     const form = document.createElement('form')
//     form.classList.add("modal-content-form")

//     const nameLabel = document.createElement("label");
//     nameLabel.textContent = "Name:";
//     nameLabel.classList.add("content-form-label");
//     const nameInput = document.createElement("input");
//     nameInput.type = "text";
//     nameInput.name = "name";
//     nameInput.id = "name";
//     nameInput.value = product.name;
//     nameLabel.appendChild(nameInput);

//     const ingredientsLabel = document.createElement("label");
//     ingredientsLabel.textContent = "Ingredients:";
//     ingredientsLabel.classList.add("content-form-label");
//     const ingredientsInput = document.createElement("textarea");
//     ingredientsInput.name = "ingredients";
//     ingredientsInput.id = "ingredients";
//     ingredientsInput.value = product.ingredients.join(", ");
//     ingredientsLabel.appendChild(ingredientsInput);


//     const caloriesLabel = document.createElement("label");
//     caloriesLabel.textContent = "Calories:";
//     caloriesLabel.classList.add("content-form-label");
//     const caloriesInput = document.createElement("input");
//     caloriesInput.name = "calories";
//     caloriesInput.id = "calories";
//     caloriesInput.value = product.caloriesPerServing;
//     caloriesLabel.appendChild(caloriesInput);
  

//     const modalContentButtons = document.createElement("div")
//     modalContentButtons.classList.add("modal-content-buttons")

//     const cancel = document.createElement("button")
//     cancel.classList.add("modal-content-button")
//     cancel.id = "cancel"
//     cancel.textContent = "cancel"

//     const save = document.createElement("button")
//     save.classList.add("modal-content-button")
//     save.id = "save"
//     save.textContent = "save"

//     modalContentButtons.append(cancel, save)
//     form.append(nameLabel, ingredientsLabel, caloriesLabel, modalContentButtons)
//     modalContent.append(contentSvg, modalContentTitle, form)
//     modalEdit.append(modalContent)

//     document.body.append(modalEdit)


//     contentSvg.addEventListener("click", () => {
//         modalEdit.remove()
//     })

//     save.addEventListener("click", (e) => {
//         e.preventDefault()

//         const updateData = {
//             name: nameInput.value.trim(),
//             ingredients: ingredientsInput.value.split(",").map((item) => item.trim())
//         }
//         editData(product.id, updateData);
//         modalEdit.remove()
//         console.log("the recept has been changed")
//     })

//     cancel.addEventListener("click", () => {
//         modalEdit.remove()
//     })

// }


import {getData} from "./getData.js"
getData()

