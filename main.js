const amountInput = document.querySelector("#amount")
const firstOption = document.querySelector("#firstCurrencyOption")
const secondOption = document.querySelector("#secondCurrencyOption")
const resultInput = document.querySelector("#result")
const button = document.querySelector("#button");
const currency = new Currency();
runEventListeners();
function runEventListeners() {
    button.addEventListener("click", exchange);
    amountInput.addEventListener("submit", exchange)
}

function exchange(e) {
    e.preventDefault();
    const amount = Number(amountInput.value.trim())
    console.log(typeof amount, " ", amount)
    const firstOptionValue = firstOption.options[firstOption.selectedIndex].textContent;
    const secondOptionValue = secondOption.options[secondOption.selectedIndex].textContent;
    currency.exchange(amount, firstOptionValue, secondOptionValue)
        .then((result) => {
            resultInput.value = result.toFixed(3) + " " + secondOptionValue;
        })
}