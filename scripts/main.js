const btnMinus = document.querySelectorAll('.minus')
const btnPlus = document.querySelectorAll('.plus')
const btnAddToCart = document.querySelectorAll('.add-to-cart')

let totalSum = 0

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
        
    })
});