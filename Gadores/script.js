// Get HTML elements
const loadBtn = document.getElementById("loadBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const usersContainer = document.getElementById("usersContainer");

// State variable to store users
let users = [];

// This is an async function - it can wait!
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    return data; // Return the data after converting it to JSON
  } catch (error) {
    throw error; // Throw an error if fetching fails
  }
}

function createUserCard(user) {
  // Create a div for the user
  const card = document.createElement("div");
  card.className = "user-card";
  
  // Add user info inside
  card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
    `;
  
  return card;
}

function renderUsers(userList) {
  // Clear existing content
  usersContainer.innerHTML = "";
  
  // Loop through each user and add to page
  userList.forEach(user => {
    const card = createUserCard(user);
    usersContainer.appendChild(card);
  });
}

// When button is clicked
loadBtn.addEventListener("click", async () => {
  // 1. Reset state
  errorDiv.classList.add("hidden");
  usersContainer.innerHTML = "";
  
  // 2. Show loading
  loadingDiv.classList.remove("hidden");
  loadBtn.disabled = true;
  loadBtn.textContent = "Loading...";
  
  try {
    // 3. Fetch data (this might fail!)
    users = await fetchUsers();
    
    // 4. Display users
    renderUsers(users);
    
  } catch (error) {
    // 5. If something goes wrong
    errorDiv.textContent = "Error: Could not load users. Please try again.";
    errorDiv.classList.remove("hidden");
    console.log("Error:", error);
    
  } finally {
    // 6. Always run this - hide loading, re-enable button
    loadingDiv.classList.add("hidden");
    loadBtn.disabled = false;
    loadBtn.textContent = "Load Users";
  }
});

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  
  // Filter users by name
  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm)
  );
  
  // Show filtered results
  renderUsers(filtered);
});


//1 What does `await` do? Why do we need it? = await makes the code pause and wait until something finishes (like fetching data) before moving on to the next line. 
// Why we need it: Without await, we would have to use .then() and .catch(), which can be messy. await helps keep things simple and easy to read.
//2. What happens if the API is down? How does our code handle that? = f the API is down (like the server is not working), our code will show an error message instead of crashing.
// How it handles it: We use a try and catch block. The try part tries to fetch data, and if it fails, the catch part shows an error.
//3. What's the difference between `try` and `catch`? = It’s where we put the code that might cause an error.
//catch: If there’s an error in the try block, catch handles it and shows an error message.