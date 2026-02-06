// ---------------- THROTTLE FUNCTION ----------------
function throttle(func, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      func.apply(this, args);
    }
  };
}

// ---------------- API SEARCH FUNCTION ----------------
async function searchUsers(query) {
  if (!query) return;

  const url = `https://api.github.com/search/users?q=${query}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    displayResults(data.items);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}

// ---------------- DISPLAY RESULTS ----------------
function displayResults(users) {
  const result = document.getElementById("result");
  result.innerHTML = "";

  if (!users || users.length === 0) {
    result.innerHTML = "<li>No users found</li>";
    return;
  }

  users.forEach(user => {
    const li = document.createElement("li");

    li.innerHTML = `
      <img src="${user.avatar_url}" width="30" style="vertical-align:middle" />
      <a href="${user.html_url}" target="_blank">
        ${user.login}
      </a>
    `;

    result.appendChild(li);
  });
}

// ---------------- THROTTLED SEARCH ----------------
const throttledSearch = throttle(searchUsers, 1000);


// ---------------- INPUT EVENT ----------------
document.getElementById("searchInput").addEventListener("keyup", function (e) {
    throttledSearch(e.target.value);
  });
