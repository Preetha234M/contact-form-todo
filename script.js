// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let subject = document.getElementById("subject").value.trim();
  let message = document.getElementById("formMessage");

  if (!name || !email || !subject) {
    message.style.color = "red";
    message.innerText = "⚠️ Please fill all fields!";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    message.style.color = "red";
    message.innerText = "⚠️ Please enter a valid email!";
  } else {
    message.style.color = "green";
    message.innerText = "✅ Form submitted successfully!";
    this.reset();
  }
});

// To-Do List
document.getElementById("addTask").addEventListener("click", function() {
  let taskInput = document.getElementById("taskInput");
  let taskValue = taskInput.value.trim();
  let taskList = document.getElementById("taskList");

  if (taskValue === "") return;

  let li = document.createElement("li");
  li.textContent = taskValue;

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = "";
});
