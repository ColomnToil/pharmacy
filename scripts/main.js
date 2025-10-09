const btnMinus = document.querySelectorAll('.minus')
const btnPlus = document.querySelectorAll('.plus')
const btnAddToCart = document.querySelectorAll('.add-to-cart')
const spanTotalSum = document.querySelector('#total-amount')
const spanNoSalSum = document.querySelector('#no-sel-amount')

let totalSum = 0

function renderTotalSum() {
    spanNoSalSum.innerText = totalSum + ' р.'
    totalSum >= 2000 ? spanTotalSum.innerText = totalSum / 100 * 80 + ' р.' : spanTotalSum.innerText = totalSum + ' р.'
}

btnMinus.forEach(e => {
    e.addEventListener('click', function () {
        const inputAmountProduct = e.parentElement.querySelector('.quantity-input')
        inputAmountProduct.value >= 1 ? --inputAmountProduct.value : false
    })
});

btnPlus.forEach(e => {
    e.addEventListener('click', function () {
        ++e.parentElement.querySelector('.quantity-input').value
    })
});

btnAddToCart.forEach(e => {
    e.addEventListener('click', function () {
        totalSum += e.value * e.parentElement.querySelector('.quantity-input').value
        renderTotalSum()
    })
});