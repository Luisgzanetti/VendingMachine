const moeda25 = document.getElementById('moeda25')
const moeda50 = document.getElementById('moeda50')
const moeda100 = document.getElementById('moeda100')
const vendingMachine = document.getElementById('vending-machine')
const saldoText = document.getElementById('saldo')
const btnContainer = document.getElementById('buttons-container')
const infoDisplay = document.getElementById('info-display')
const inventory = document.querySelector('.inventory-display')

const url = 'https://api.jsonbin.io/v3/b/69d64173aaba882197d7779a';

async function fetchData() {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data.record.bebidas;
}

let listaRefris = []
fetchData().then(data => {
    listaRefris = data;
    createButtons();
}).catch(error => {
    console.error("Erro ao buscar as bebidas:", error);
});

function createButtons() {
    btnContainer.innerHTML = ''

    listaRefris.forEach(element => {
        const btnDisplay = document.createElement('div')
        btnDisplay.classList.add("button-display", "mb-2")

        const btn = document.createElement('button')
        btn.addEventListener('click', function () {
            comprarRefri(element)
        })

        const btnText = document.createElement('p')
        btnText.classList.add("ms-3", "mb-0")
        btnText.textContent = `${element.sabor}: $${element.preco.toFixed(2)}`

        btnDisplay.appendChild(btn)
        btnDisplay.appendChild(btnText)
        btnContainer.appendChild(btnDisplay)
    })
}

let saldo = 0.00

function aumentarSaldo(id) {
    switch (id) {
        case 'moeda25':
            saldo += 0.25
            break
        case 'moeda50':
            saldo += 0.50
            break
        case 'moeda100':
            saldo += 1.00
            break
    }
    saldoText.textContent = `Saldo: ${saldo.toFixed(2)} $`
}

async function comprarRefri(bebidaEscolhida) {

    if (saldo >= bebidaEscolhida.preco) {
        saldo -= bebidaEscolhida.preco
        saldoText.textContent = `Saldo: ${saldo.toFixed(2)} $`
    } else {
        const errorText = document.createElement('p');
        errorText.textContent = "Saldo insuficiente!!!";

        while (infoDisplay.firstChild) {
            infoDisplay.removeChild(infoDisplay.firstChild);
        }

        infoDisplay.appendChild(errorText);
        return;
    }

    const addedText = document.createElement('p');
    addedText.textContent = `Refrigerante ${bebidaEscolhida.sabor} liberado`

    const trocoText = document.createElement('p');
    trocoText.textContent = `Troco Devolvido: ${saldo.toFixed(2)} $`
    saldo = 0.00
    saldoText.textContent = `Saldo: ${saldo.toFixed(2)} $`

    while (infoDisplay.firstChild) {
        infoDisplay.removeChild(infoDisplay.firstChild);
    }

    infoDisplay.appendChild(addedText);
    infoDisplay.appendChild(trocoText);
}

moeda25.addEventListener('dragstart', function (e) {
    e.dataTransfer.setData('text/plain', e.target.id)
})

moeda50.addEventListener('dragstart', function (e) {
    e.dataTransfer.setData('text/plain', e.target.id)
})

moeda100.addEventListener('dragstart', function (e) {
    e.dataTransfer.setData('text/plain', e.target.id)
})

vendingMachine.addEventListener('dragover', function (e) {
    e.preventDefault()
})

vendingMachine.addEventListener('drop', function (e) {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    aumentarSaldo(id)
})