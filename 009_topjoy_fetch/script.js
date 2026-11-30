const messageBox = document.querySelector('#messageBox')
const messageButton = document.querySelector('#messageButton')
const messages = []
//console.log(messageBox, messageButton)
//console.log(messages)

window.addEventListener('DOMContentLoaded', fetchUzik)
messageButton.addEventListener('click', ujUzenet)

async function fetchUzik() {
    try {
        const uzik = await fetch('./uzik.csv')
        //console.log(uzik)
        const uzikText = uzik.text()
        console.log(uzikText)
        
    } catch (error) {
        console.log(error)
    }
}

function ujUzenet() {
    //console.log('műkdik');
    //const veletlen = Math.floor(Math.random() * 10) + 1
    //const veletlen = Math.ceil(Math.random() * 10)
    if (messages.length === 0) {
        messageBox.textContent = 'Nem található üzenet'
    } else {
        const veletlen = Math.floor(Math.random() * messages.length)
        console.log(veletlen)
        messageBox.textContent = messages[veletlen]
    }
}
