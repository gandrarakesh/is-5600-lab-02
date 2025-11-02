document.addEventListener("DOMContentLoaded", () => {
  
  const stocksData = JSON.parse(stockContent);
  const userData = JSON.parse(userContent);

  const userList = document.querySelector(".user-list");
  const portfolioDetails = document.querySelector(".portfolio-list");
  const deleteButton = document.querySelector("#btnDelete");
  const saveButton = document.querySelector("#btnSave");

  generateUserList(userData);

  
  userList.addEventListener("click", (event) =>
    handleUserListClick(event, userData, stocksData)
  );

 
  portfolioDetails.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
      viewStock(event.target.id, stocksData);
    }
  });

  saveButton.addEventListener("click", (event) => {
    event.preventDefault();
    const id = document.querySelector("#userID").value;
    for (let i = 0; i < userData.length; i++) {
      if (userData[i].id == id) {
        userData[i].user.firstname = document.querySelector("#firstname").value;
        userData[i].user.lastname = document.querySelector("#lastname").value;
        userData[i].user.address = document.querySelector("#address").value;
        userData[i].user.city = document.querySelector("#city").value;
        userData[i].user.email = document.querySelector("#email").value;

        generateUserList(userData);
        break;
      }
    }
  });

  deleteButton.addEventListener("click", (event) => {
    event.preventDefault();
    const userId = document.querySelector("#userID").value;
    const userIndex = userData.findIndex((u) => u.id == userId);
    if (userIndex !== -1) {
      userData.splice(userIndex, 1);
      generateUserList(userData);
      clearForm();
      portfolioDetails.innerHTML = "";
    }
  });
});

function generateUserList(users) {
  const userList = document.querySelector(".user-list");
  userList.innerHTML = "";

  users.forEach(({ user, id }) => {
    const listItem = document.createElement("li");
    listItem.innerText = `${user.lastname}, ${user.firstname}`;
    listItem.setAttribute("id", id);
    userList.appendChild(listItem);
  });
}


function handleUserListClick(event, users, stocks) {
  const userId = event.target.id;
  if (!userId) return; // clicked on empty area or non-li element

  const user = users.find((u) => u.id == userId);
  if (!user) return;

  populateForm(user);
  renderPortfolio(user, stocks);
}


function populateForm(data) {
  if (!data) return;
  const { user, id } = data;

  document.querySelector("#userID").value = id ?? "";
  document.querySelector("#firstname").value = user.firstname ?? "";
  document.querySelector("#lastname").value = user.lastname ?? "";
  document.querySelector("#address").value = user.address ?? "";
  document.querySelector("#city").value = user.city ?? "";
  document.querySelector("#email").value = user.email ?? "";
}


function clearForm() {
  document.querySelector("#userID").value = "";
  document.querySelector("#firstname").value = "";
  document.querySelector("#lastname").value = "";
  document.querySelector("#address").value = "";
  document.querySelector("#city").value = "";
  document.querySelector("#email").value = "";
}


function renderPortfolio(user, stocks) {
  const { portfolio } = user;
  const portfolioDetails = document.querySelector(".portfolio-list");
  portfolioDetails.innerHTML = "";

  if (!Array.isArray(portfolio)) return;

  portfolio.forEach(({ symbol, owned }) => {
    const wrapper = document.createElement("div");
    wrapper.className = "portfolio-item";

    const symbolEl = document.createElement("p");
    symbolEl.className = "portfolio-symbol";
    symbolEl.innerText = symbol;

    const sharesEl = document.createElement("p");
    sharesEl.className = "portfolio-shares";
    sharesEl.innerText = owned;

    const actionEl = document.createElement("button");
    actionEl.className = "portfolio-view";
    actionEl.innerText = "View";
    actionEl.setAttribute("id", symbol);

    wrapper.appendChild(symbolEl);
    wrapper.appendChild(sharesEl);
    wrapper.appendChild(actionEl);

    portfolioDetails.appendChild(wrapper);
  });
}


function viewStock(symbol, stocks) {
  const stockArea = document.querySelector(".stock-form");
  if (!stockArea) return;

  const stock = stocks.find((s) => s.symbol == symbol);
  if (!stock) return;

  document.querySelector("#stockName").textContent = stock.name ?? "";
  document.querySelector("#stockSector").textContent = stock.sector ?? "";
  document.querySelector("#stockIndustry").textContent = stock.subIndustry ?? "";
  document.querySelector("#stockAddress").textContent = stock.address ?? "";

  // Correct template literal for dynamic logo path
  document.querySelector("#logo").src = `logos/${symbol}.svg`;
}
