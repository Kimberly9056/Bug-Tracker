

document.addEventListener("DOMContentLoaded", function() {
  const createButton = document.getElementById("createTicketButton");
  const ticketContainer = document.getElementById("ticketContainer");
  const filterSelect = document.getElementById("filterSelect");

  createButton.addEventListener("click", createTicket);
  filterSelect.addEventListener("change", filterTickets);

  function createTicket() {
    const ticket = document.createElement("div");
    ticket.classList.add("ticket");
    
    ticket.innerHTML = `
    <div class="ticket-header" ${getProgressColorClass("Open")}">
    <button id="priorityButton"></button>
    <h3 class="ticket-title">Bug with long name #1</h3>
    <div class="ticket-progress" contenteditable>Open</div>
    <div class="bug-handlerphoto"></div>
    </div>
  
  <div class="ticket-content">
    Bug Description
    <div class="ticket-contentdetailed">
      <label> Detailed: </label> Bug Description
    </div>
  </div>

  <div class="ticket-footer">
    <div class="ticket-dates">
    <span class="created-on">Created on: </span>
    <span class="ticket-date">10 July 2023</span>
    <span class="end-date">End Date: </span>
    <span class="ticket-enddate">30 July 2023</span>
    </div>

    
      <select id="bughandler">
      <option value="1"> Kimberly </option>
      <option value="2"> Kuhlekonke </option>
      <option value="3"> Rivoningo </option>
      <option value="4"> Nicolaas </option>
      </select>
      
    <div class="crudbuttons">
      <button class="togglebt">Toggle View</button>
      <button class="savebt">Save</button>
      <button class="editbt">Edit</button>
      <button class="deletebt">Delete</button>
    </div>
  </div>
    `;

    const deleteButton = ticket.querySelector(".deletebt");
    deleteButton.addEventListener("click", () => deleteTicket(ticket));

    const editButton = ticket.querySelector(".editbt");
    editButton.addEventListener("click", () => enableEdit(ticket));

    const saveButton = ticket.querySelector(".savebt");
    saveButton.addEventListener("click", () => saveTicket(ticket));

    const priorityButton = ticket.querySelector("#priorityButton");
    priorityButton.addEventListener("click", () => changePriority(priorityButton));

    const toggleButton = ticket.querySelector(".togglebt");
    toggleButton.addEventListener("click", () => toggle(ticket));

    ticketContainer.appendChild(ticket);
  }

  function deleteTicket(ticket) {
    ticket.remove();
    removeTicketFromLocalStorage(ticket);
    
  }

  function removeTicketFromLocalStorage(ticket) {
    let tickets = getTicketsFromLocalStorage();

    const index = tickets.findIndex(
      storedTicket => storedTicket.title === ticket.querySelector(".ticket-title").textContent
    );

    if (index !== -1) {
      tickets.splice(index, 1);
      saveTicketsToLocalStorage(tickets);
    }
  }

  function loadTickets() {
    ticketContainer.innerHTML = "";

    const tickets = getTicketsFromLocalStorage();

    tickets.forEach(ticket => {
      const ticketElement = createTicketElement(ticket);
      ticketContainer.appendChild(ticketElement);
    });
  }

  function createTicketElement(ticket) {
    const ticketElement = document.createElement("div");
    ticketElement.classList.add("ticket");

    ticketElement.innerHTML = `
      <div class="ticket-header ${getProgressColorClass(ticket.progress)}">
        <button id="priorityButton"> </button>
        <h3 class="ticket-title">${ticket.title}</h3>
        <div class="ticket-progress" contenteditable>${ticket.progress}</div>
        <div class="priority"></div>
        
      </div>
        <div class="ticket-content">
          ${ticket.description}
        </div>
        <div class="ticket-contentdetailed">
          ${ticket.fulldescription}
        </div>
        <div class="ticket-footer">
          <div class="ticket-dates">
            <span class="created-on">Created on: </span>
            <span class="ticket-date">${ticket.beginDate}</span>
            <span class="end-date">End Date: </span>
            <span class="ticket-enddate">${ticket.endDate}</span>
          </div>

          <select id="bughandler">
            <option value="Kimberly">Kimberly</option>
            <option value="Kuhlekonke">Kuhlekonke</option>
            <option value="Rivoningo">Rivoningo</option>
            <option value="Nicolaas">Nicolaas</option>
          </select>

          <div class="crudbuttons">
            <button class="togglebt">Toggle View</button>
            <button class="savebt">Save</button>
            <button class="editbt">Edit</button>
            <button class="deletebt">Delete</button>
          </div>
        </div>
      </div>
    `;

    const deleteButton = ticketElement.querySelector(".deletebt");
    deleteButton.addEventListener("click", () => deleteTicket(ticketElement));

    const editButton = ticketElement.querySelector(".editbt");
    editButton.addEventListener("click", () => enableEdit(ticketElement));

    const saveButton = ticketElement.querySelector(".savebt");
    saveButton.addEventListener("click", () => saveTicket(ticketElement));

    const priorityButton = ticketElement.querySelector("#priorityButton");
    priorityButton.addEventListener("click", () => changePriority(priorityButton));

    const toggleButton = ticketElement.querySelector(".togglebt");
    toggleButton.addEventListener("click", () => toggle(ticketElement));

    const bugHandlerSelect = ticketElement.querySelector("#bughandler");
    bugHandlerSelect.value = ticket.bugHandler; 

    const priority = ticket.priority || "low";
    setPriorityColor(priorityButton, priority);

    return ticketElement;
  }

  function getProgressColorClass(progress) {
    if (progress === "Resolved") {
      return "resolved-color";
    } else if (progress === "Open") {
      return "open-color";
    } else if (progress === "Overdue") {
      return "overdue-color";
    } else {
      return "";
    }
  }

  function updateTicketInLocalStorage(ticketData) {
    const tickets = getTicketsFromLocalStorage();

    const index = tickets.findIndex(
      storedTicket => storedTicket.title === ticketData.title
    );

    if (index !== -1) {
      tickets[index] = ticketData;
    } else {
      tickets.push(ticketData);
    }

    saveTicketsToLocalStorage(tickets);
  }

  function saveTicket(ticket) {
    const ticketTitle = ticket.querySelector(".ticket-title");
    const description = ticket.querySelector(".ticket-content");
    const beginDate = ticket.querySelector(".ticket-date");
    const endDate = ticket.querySelector(".ticket-enddate");
    const progress = ticket.querySelector(".ticket-progress");
    const ticketHeader = ticket.querySelector(".ticket-header");
    const priorityButton = ticket.querySelector("#priorityButton");
    const priority = priorityButton.dataset.priority;
    const fulldescription = ticket.querySelector(".ticket-contentdetailed");
    const bugHandler = ticket.querySelector("#bughandler").value;

    const ticketData = {
      title: ticketTitle.textContent,
      description: description.textContent,
      beginDate: beginDate.textContent,
      endDate: endDate.textContent,
      progress: progress.textContent,
      priority: priority,
      fulldescription: fulldescription.textContent,
      bugHandler: bugHandler,
    };

    updateTicketInLocalStorage(ticketData);
    saveTicketsToLocalStorage(getTicketsFromLocalStorage());

    ticketHeader.classList.remove("completed-color", "busy-color", "overdue-color");

    ticketTitle.contentEditable = false;
    description.contentEditable = false;
    beginDate.contentEditable = false;
    endDate.contentEditable = false;
    progress.contentEditable = false;
    fulldescription.contentEditable = false;

    ticketTitle.classList.remove("editable");
    description.classList.remove("editable");
    beginDate.classList.remove("editable");
    endDate.classList.remove("editable");
    progress.classList.remove("editable");
    fulldescription.classList.remove("editable");

    const progressColorClass = getProgressColorClass(progress.textContent);
    ticketHeader.classList.add(progressColorClass);

    let desc = ticket.querySelector(".ticket-contentdetailed");
    if (desc.style.display === "Block") {
      desc.style.display = "none";
    } else {
    }
    alert('ticket saved')

  }

  function enableEdit(ticket) {
    const ticketTitle = ticket.querySelector(".ticket-title");
    const description = ticket.querySelector(".ticket-content");
    const beginDate = ticket.querySelector(".ticket-date");
    const endDate = ticket.querySelector(".ticket-enddate");
    const progress = ticket.querySelector(".ticket-progress");
    const fulldescription = ticket.querySelector(".ticket-contentdetailed");

    ticketTitle.contentEditable = true;
    description.contentEditable = true;
    beginDate.contentEditable = true;
    endDate.contentEditable = true;
    progress.contentEditable = true;
    fulldescription.contentEditable = true;

    ticketTitle.classList.add("editable");
    description.classList.add("editable");
    beginDate.classList.add("editable");
    endDate.classList.add("editable");
    progress.classList.add("editable");
    fulldescription.classList.add("editable");

    let desc = ticket.querySelector(".ticket-contentdetailed");
    if (desc.style.display === "none") {
      desc.style.display = "block";
    } else {
    }
  }

  function filterTickets() {
    const selectedFilter = filterSelect.value;
    const tickets = Array.from(ticketContainer.getElementsByClassName("ticket"));

    tickets.forEach(ticket => {
      const progress = ticket.querySelector(".ticket-progress").textContent;
      const isVisible = selectedFilter === "all" || progress.toLowerCase() === selectedFilter;
      ticket.style.display = isVisible ? "block" : "none";
    });
  }

  function getTicketsFromLocalStorage() {
    let tickets = [];
    if (localStorage.getItem("tickets")) {
      tickets = JSON.parse(localStorage.getItem("tickets"));
    }
    return tickets;
  }

  function saveTicketsToLocalStorage(tickets) {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }

  function toggle(ticket) {
    let desc = ticket.querySelector(".ticket-contentdetailed");
    if (desc.style.display === "block") {
      desc.style.display = "none";
    } else {
      desc.style.display = "block";
    }
  }

  function changePriority(button) {
    const priorityButton = button || document.getElementById("priorityButton");

    let priority = priorityButton.dataset.priority || "low";

    if (priority === "low") {
      priority = "medium";
    } else if (priority === "medium") {
      priority = "high";
    } else if (priority === "high") {
      priority = "low";
    }

    setPriorityColor(priorityButton, priority);
    priorityButton.dataset.priority = priority;
  }

  function setPriorityColor(button, priority) {
    if (priority === "low") {
      button.style.backgroundColor = "green";
    } else if (priority === "medium") {
      button.style.backgroundColor = "yellow";
    } else if (priority === "high") {
      button.style.backgroundColor = "red";
    }
  }

  loadTickets();
});
