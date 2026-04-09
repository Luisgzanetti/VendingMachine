const moeda25 = document.getElementById('moeda25')
const moeda50 = document.getElementById('moeda50')
const moeda100 = document.getElementById('moeda100')
const vendingMachine = document.getElementById('vending-machine')
const saldoText = document.getElementById('saldo')
const btnSuperCola = document.getElementById('btnSuperCola')
const btnLaranjone = document.getElementById('btnLaranjone')
const btnSuperColaCereja = document.getElementById('btnSuperColaCereja')
const btnAgua = document.getElementById('btnAgua')
const btnAguaComGas = document.getElementById('btnAguaComGas')

const url = 'https://api.jsonbin.io/v3/b/69d64173aaba882197d7779a';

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
    saldoText.textContent = `Saldo: ${saldo.toFixed(2)}$`
}

async function comprarRefri(id) {
    idMap = {
        'btnSuperCola': 'Super Cola',
        'btnLaranjone': 'Laranjone',
        'btnSuperColaCereja': 'Super Cola Cereja',
        'btnAgua': 'Água',
        'btnAguaComGas': 'Água Com Gás'
    }

    const data = await fetch(url)
    const json = await data.json()

    console.log(json)


    const listaRefris = json.record.bebidas

    console.log(listaRefris)
    console.log(listaRefris[0])


    listaRefris.forEach(element => {
        if (element.sabor === idMap[id]) {
            if (saldo >= element.preco) {
                saldo -= element.preco
                saldoText.textContent = `Saldo: ${saldo.toFixed(2)}$`
            }
        }
    });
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

btnSuperCola.addEventListener('click', function () {
    comprarRefri(btnSuperCola.id)
})

btnLaranjone.addEventListener('click', function () {
    comprarRefri(btnLaranjone.id)
})

btnSuperColaCereja.addEventListener('click', function () {
    comprarRefri(btnSuperColaCereja.id)
})

btnAgua.addEventListener('click', function () {
    comprarRefri(btnAgua.id)
})

btnAguaComGas.addEventListener('click', function () {
    comprarRefri(btnAguaComGas.id)
})