

const BASE_URL = "https://v6.exchangerate-api.com/v6/e87d265a42b75d6ece161aae/latest";


  const dropdowns = document.querySelectorAll(".dropdown select");
  const btn = document.querySelector("form button");
  const fromCurr = document.querySelector(".from select");
  const toCurr = document.querySelector(".to select");
  const msg = document.querySelector(".msg");

  // adding the country list to the option fields directly 
  for(let select of dropdowns){
    for(currCode in countryList){
        let newOptions = document.createElement("option");
        newOptions.innerText = currCode;
        newOptions.value= currCode ;
        
        if(select.name==="from"&&currCode==="USD"){
            newOptions.selected  = "selected";
        }else if(select.name==="to"&&currCode==="INR"){
            newOptions.selected ="selected";
        }
        select.append(newOptions);
    }
    select.addEventListener('change',(evt)=>{
        updateFlag(evt.target);
    });
  }

const updateFlag =(element)=>{
    let flagId = element.value;
    let currCode = countryList[flagId];
    let newSrc = `https://flagsapi.com/${currCode}/flat/64.png` ;
    let image = element.parentElement.querySelector("img");
    image.src = newSrc ;

}
  btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector(".amount input");
  let amtValue = amount.value;

  if (amtValue <= 0 || !amtValue) {
    amtValue = 1;
    amount.value = 1;
  }
  const URL = `${BASE_URL}/${fromCurr.value}`;

  try {
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.conversion_rates[toCurr.value];
    let finalAmount = (amtValue * rate).toFixed(2);
    msg.innerText = `Converted Amount: ${amtValue} ${fromCurr.value} to ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    console.error("Error fetching conversion:", err);
  }
});

// this happen when our web is load first time 

window.addEventListener("load", async () => {
  let amount = document.querySelector(".amount input");
  let amtValue = amount.value;

  if (amtValue <= 0 || !amtValue) {
    amtValue = 1;
    amount.value = 1;
  }

  const URL = `${BASE_URL}/${fromCurr.value}`;

  try {
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.conversion_rates[toCurr.value];
    let finalAmount = (amtValue * rate).toFixed(2);
    msg.innerText = `Converted Amount: ${amtValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    console.error("Error fetching conversion:", err);
  }
});
