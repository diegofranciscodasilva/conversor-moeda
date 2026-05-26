const directionSelect = document.getElementById('direction')
const inputValue = document.getElementById('value')
const button = document.getElementById('convert')
const result = document.getElementById('result')

function formatBRL(value) {
    return Number(value).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function formatUSD(value) {
    return Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

async function convertValues() {
    const raw = inputValue.value.trim()
    if (raw === '') {
        alert('Por favor, insira um valor para converter.')
        return
    }

    const amount = parseFloat(raw.replace(',', '.'))
    if (Number.isNaN(amount)) {
        alert('Valor inválido. Use apenas números.')
        return
    }

    button.disabled = true
    const prevText = button.textContent
    button.textContent = 'Convertendo...'

    try {
        const resp = await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL')
        if (!resp.ok) throw new Error('Falha na requisição')
        const data = await resp.json()

        const priceDolar = parseFloat(data.USDBRL.bid)
        if (Number.isNaN(priceDolar)) throw new Error('Cotação inválida')

        const direction = directionSelect.value // 'USD-BRL' or 'BRL-USD'
        let output = ''

        if (direction === 'USD-BRL') {
            const converted = amount * priceDolar
            output = `U$ ${formatUSD(amount)} = R$ ${formatBRL(converted)}`
        } else {
            const converted = amount / priceDolar
            output = `R$ ${formatBRL(amount)} = U$ ${formatUSD(converted)}`
        }

        result.innerHTML = output
    } catch (err) {
        console.error(err)
        alert('Erro ao buscar a cotação. Tente novamente mais tarde.')
    } finally {
        button.disabled = false
        button.textContent = prevText
    }
}

// Atualiza placeholder quando troca a direção
directionSelect.addEventListener('change', () => {
    if (directionSelect.value === 'USD-BRL') {
        inputValue.placeholder = 'Digite o valor em U$'
    } else {
        inputValue.placeholder = 'Digite o valor em R$'
    }
})

button.addEventListener('click', convertValues)
inputValue.addEventListener('keydown', (e) => { if (e.key === 'Enter') convertValues() })
