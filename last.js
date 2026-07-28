function onFormSubmit() {
    const formData = new FormData(document.querySelector("form"));
    insertNewRecord(formData);
    resetForm();
  }
  
  function insertNewRecord(data) {
    const table = document.getElementById("employeeList").getElementsByTagName("tbody")[0];
    const newRow = table.insertRow(table.length);
    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let cell3 = newRow.insertCell(2);
    let cell4 = newRow.insertCell(3);
    let cell5 = newRow.insertCell(4);
    let cell6 = newRow.insertCell(5);
    let cell7 = newRow.insertCell(6);
  
    cell1.innerHTML = data.get("id");
    cell2.innerHTML = data.get("name");
    cell3.innerHTML = data.get("surname");
    cell4.innerHTML = data.get("email");
    cell5.innerHTML = data.get("username");
  
    const photoFile = data.get("photo");
    const photoURL = URL.createObjectURL(photoFile);
    const photoElement = document.createElement("img");
    photoElement.src = photoURL;
    photoElement.alt = "Photo";
    photoElement.classList.add("uploaded-photo");
    cell6.appendChild(photoElement);
  
    
  
   
    const deleteLink = document.createElement("a");
    deleteLink.href = "#";
    deleteLink.innerText = "Delete";
    deleteLink.addEventListener("click", () => {
      deleteRecord(newRow);
    });
    cell7.appendChild(deleteLink);
  }
  
  
  
  function deleteRecord(row) {
    
    row.remove();
  }
  
  function resetForm() {
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("surname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("username").value = "";
  }
  