function render(factOfTheDay, randomFactGenerator) {

    const container = document.querySelector('#container');
    container.innerHTML = "";
    container.style = "display: flex; flex-direction: column; justify-content: center; align-items: center;";
    const text = document.createElement("h1");
    text.textContent = "RANDOM FACT OF THE DAY";
    const factOfTheDayH = document.createElement("h3");
    factOfTheDayH.textContent = factOfTheDay;
    container.appendChild(text);
    container.appendChild(factOfTheDayH);

    const div = document.createElement("div");
    div.style = "display: flex; flex-direction: column; justify-content: center; margin-top: 20px; width:1000px; align-items: center;"; 

    const button = document.createElement("button");
    button.style = "width: 200px;"
    button.textContent = "Generate Random Useless Fact (English)";
    button.addEventListener ("click", async () => {
        div.innerHTML = "";
        

        const promise = randomFactGenerator();
        const randomFact = await promise;
        console.log(randomFact);
        const h3 = document.createElement("h3");
        h3.textContent = randomFact.text;
        div.style.border = "2px solid"
        div.appendChild(h3);

    });

    const buttonDe = document.createElement("button");
    buttonDe.style = "width: 200px;"
    buttonDe.textContent = "Generate Random Useless Fact (German)";
    buttonDe.addEventListener ("click", async () => {
        div.innerHTML = "";
        

        const promise = randomFactGenerator("de");
        const randomFact = await promise;
        console.log(randomFact);
        const h3 = document.createElement("h3");
        h3.textContent = randomFact.text;
        div.style.border = "2px solid"
        div.appendChild(h3);

    });

    const buttonDiv = document.createElement("div");
    buttonDiv.style = "display: flex;"

    buttonDiv.appendChild(button);
    buttonDiv.appendChild(buttonDe);
    container.appendChild(buttonDiv);
    container.appendChild(div);
}

export default { render }; 