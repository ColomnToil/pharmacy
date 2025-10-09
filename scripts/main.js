const productsSection = document.querySelector('.products-grid')
const spanTotalSum = document.querySelector('#total-amount')
const spanNoSalSum = document.querySelector('#no-sel-amount')

let totalSum = 0

const products = [
    { title: 'Обезболивающий', price: 150, amount: 8 },
    { title: 'Жаропонижающий', price: 100, amount: 12 },
    { title: 'Бинт', price: 50, amount: 45 },
    { title: 'Снотворное', price: 300, amount: 3 },
    { title: 'Антиаллерген', price: 500, amount: 7 },
    { title: 'Антисептик', price: 125, amount: 32 }
]

function renderTotalSum() {
    spanNoSalSum.innerText = totalSum + ' р.'
    totalSum >= 2000 ? spanTotalSum.innerText = totalSum / 100 * 80 + ' р.' : spanTotalSum.innerText = totalSum + ' р.'
}

products.forEach(e => {
    productsSection.insertAdjacentHTML('beforeend',
        `<div class="product-card">
                <div class="product-info">
                    <h3 class="product-name">${e.title}</h3>
                    <div class="product-price">${e.price} р.</div>
                    <div class="product-amount">На складе: ${e.amount}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn minus">-</button>
                        <input type="number" class="quantity-input" min="0" max="${e.amount}" value="0">
                        <button class="quantity-btn plus">+</button>
                    </div>
                    <button value="150" class="add-to-cart">Добавить в корзину</button>
                </div>
        </div>`)
});

const btnMinus = document.querySelectorAll('.minus')
const btnPlus = document.querySelectorAll('.plus')
const btnAddToCart = document.querySelectorAll('.add-to-cart')

btnMinus.forEach(e => {
    e.addEventListener('click', function () {
        const inputAmountProduct = e.parentElement.querySelector('.quantity-input')
        Number(inputAmountProduct.value) >= 1 ? --inputAmountProduct.value : false
    })
});

btnPlus.forEach(e => {
    e.addEventListener('click', function () {
        const inputAmountProduct = e.parentElement.querySelector('.quantity-input')
        // console.log(typeof inputAmountProduct.value, typeof inputAmountProduct.max)
        Number(inputAmountProduct.value) < Number(inputAmountProduct.max) ? ++inputAmountProduct.value : false
    })
});

btnAddToCart.forEach(e => {
    e.addEventListener('click', function () {
        const inputAmountProduct = e.parentElement.querySelector('.quantity-input')
        if ((Number(inputAmountProduct.value) > 0) && (Number(inputAmountProduct.value) <= Number(inputAmountProduct.max))) {
            totalSum += e.value * inputAmountProduct.value
            inputAmountProduct.max -= inputAmountProduct.value
            inputAmountProduct.value = 0
            e.parentElement.querySelector('.product-amount').innerText = `На складе: ${inputAmountProduct.max}`
        } else {
            alert('Недопустимое количество выбранного товара')
        }
        renderTotalSum()
    })
});