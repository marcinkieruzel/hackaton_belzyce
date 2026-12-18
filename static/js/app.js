document.addEventListener("DOMContentLoaded", function() {

    var chatbot = document.querySelector("#chatbot")
    var chatHistory = document.querySelector("#chat_history")

    function readHistory() {
        return JSON.parse(chatHistory.textContent)
    }

    function addMessage(author, content) {
        var p = document.createElement("p")
        // textContent, a nie innerHTML - HTML z wiadomości nie może się wykonać
        p.textContent = author + content
        document.querySelector("#chat_content").appendChild(p)
        return p
    }

    function showHistory() {
        document.querySelector("#chat_content").textContent = ""

        readHistory().forEach(function(message) {
            addMessage(message.role === "user" ? "Ty: " : "Bot: ", message.content)
        })
    }

    function showLoader() {
        var spinner = document.createElement("span")
        spinner.className = "spinner-border"
        spinner.setAttribute("role", "status")
        spinner.setAttribute("aria-label", "Czekam na odpowiedź")
        addMessage("Bot: ", "").appendChild(spinner)
    }

    chatbot.addEventListener("submit", function(e){
        e.preventDefault()
        var chatInput = document.querySelector("#chat_input")
        var button = chatbot.querySelector("button[type=submit]")
        var question = { role: "user", content: chatInput.value }

        chatInput.value = ""
        button.disabled = true
        addMessage("Ty: ", question.content)
        showLoader()

        fetch('/api/chat', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(readHistory().concat(question))
        })
        .then(function(res){
            console.log(res)
            return res.json()
        })
        .then(function(res){
            console.log(res)
            // zapisujemy dopiero po udanej odpowiedzi
            var answer = { role: "assistant", content: res.answer }
            chatHistory.textContent = JSON.stringify(readHistory().concat(question, answer))
        })
        .catch(function(error) {
            console.log(error)
            // nie udało się - oddajemy tekst, żeby można było wysłać go ponownie
            if (!chatInput.value) {
                chatInput.value = question.content
            }
        })
        .finally(function() {
            button.disabled = false
            // rysuje rozmowę od nowa, więc loader znika
            showHistory()
        })
    })

})