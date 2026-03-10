const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"; 

const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

const updateFlag = (element) => {
   let currcode = element.value;
   let countryCode = countryList[currcode]; 
   let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
   element.parentElement.querySelector("img").src = newSrc;
}

for(let select of dropdown) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if(select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  })
};

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector(".amount input");
 let amtVal = amount.value;
 if(amtVal === "" || amtVal === "0") {
    amount.value = "1";
    amtVal = 1;
 }

try {
  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  console.log("Fetching from:", URL);
  let response = await fetch(URL);
  console.log("Response status:", response.status);
  let data = await response.json();
  console.log("Full data:", data);
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  console.log("Exchange rate:", rate);
} catch (error) {
  console.error("Error:", error);
}
});
          