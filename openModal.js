let currentEditProduct = null
let currentEditItem = null
const modalDelete = document.getElementById('modalDelete')
const cancelButton = document.getElementById('cancel-button')
const deleteButton = document.getElementById('delete-button')
const modalContentSvg = document.querySelector(".modal-content-svg")

modalContentSvg.addEventListener("click", () => {
    modalDelete.style.display = "none"
    currentEditProduct = null
    currentEditItem = null
})


deleteButton.addEventListener("click", () => {
    if (currentEditProduct && currentEditItem) {
        deleteData(currentEditProduct.id);
        currentEditItem.remove()
    }

    modalDelete.style.display = "none"
    console.log("the recept has been deleted")
    currentEditProduct = null
    currentEditItem = null
})

cancelButton.addEventListener("click", () => {
    modalDelete.style.display = "none"
    currentEditProduct = null
    currentEditItem = null
})


export function openModalEdit(item, product) {
    currentEditProduct = product
    currentEditItem = item
    const modalEdit = document.createElement('div') 
    modalEdit.id = "modalEdit"
    modalEdit.classList.add("modal")
    modalEdit.style.display = "block"

    const modalContent = document.createElement('div') 
    modalContent.classList.add("modal-content")

    const contentSvg = document.createElement('button') 
    contentSvg.id = "content-svg"
    contentSvg.classList.add("modal-content-svg")
    contentSvg.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke - width="2" stroke - linecap="round" stroke - linejoin="round"
    class="feather feather-x" >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
             </svg >`

    const modalContentTitle = document.createElement('h2')
    modalContentTitle.classList.add("modal-content-title")
    modalContentTitle.textContent = "Edit"

    const form = document.createElement('form')
    form.classList.add("modal-content-form")

    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Name:";
    nameLabel.classList.add("content-form-label");
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.name = "name";
    nameInput.id = "name";
    nameInput.value = product.name;
    nameLabel.appendChild(nameInput);

    const ingredientsLabel = document.createElement("label");
    ingredientsLabel.textContent = "Ingredients:";
    ingredientsLabel.classList.add("content-form-label");
    const ingredientsInput = document.createElement("textarea");
    ingredientsInput.name = "ingredients";
    ingredientsInput.id = "ingredients";
    ingredientsInput.value = product.ingredients.join(", ");
    ingredientsLabel.appendChild(ingredientsInput);


    const caloriesLabel = document.createElement("label");
    caloriesLabel.textContent = "Calories:";
    caloriesLabel.classList.add("content-form-label");
    const caloriesInput = document.createElement("input");
    caloriesInput.name = "calories";
    caloriesInput.id = "calories";
    caloriesInput.value = product.caloriesPerServing;
    caloriesLabel.appendChild(caloriesInput);
  

    const modalContentButtons = document.createElement("div")
    modalContentButtons.classList.add("modal-content-buttons")

    const cancel = document.createElement("button")
    cancel.classList.add("modal-content-button")
    cancel.id = "cancel"
    cancel.textContent = "cancel"

    const save = document.createElement("button")
    save.classList.add("modal-content-button")
    save.id = "save"
    save.textContent = "save"

    modalContentButtons.append(cancel, save)
    form.append(nameLabel, ingredientsLabel, caloriesLabel, modalContentButtons)
    modalContent.append(contentSvg, modalContentTitle, form)
    modalEdit.append(modalContent)

    document.body.append(modalEdit)


    contentSvg.addEventListener("click", () => {
        modalEdit.remove()
    })

    save.addEventListener("click", (e) => {
        e.preventDefault()

        const updateData = {
            name: nameInput.value.trim(),
            ingredients: ingredientsInput.value.split(",").map((item) => item.trim())
        }
        editData(product.id, updateData);
        modalEdit.remove()
        console.log("the recept has been changed")
    })

    cancel.addEventListener("click", () => {
        modalEdit.remove()
    })

}