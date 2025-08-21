async function render(onClick) {
    const container = document.querySelector('#container');
    container.innerHTML = "";
    container.style = "display: flex; flex-direction: column; justify-content: center; align-items: center;";
    const form = document.createElement("form");
    const input = document.createElement("input");
    const button = document.createElement("input");
    form.addEventListener("submit",(e)=>{
        e.preventDefault();
    })
    input.placeholder = "Word here..."
    input.id = "word";
    button.type = "button";
    button.value = "🔍"
    form.appendChild(input);
    form.appendChild(button);
    container.appendChild(form);
    const mainDiv = document.createElement("div");
    container.appendChild(mainDiv);

    button.addEventListener("click", async () => {
        const word = await onClick(input.value);
        mainDiv.innerHTML = "";
        mainDiv.appendChild(wordBuilder(word));
    })


}

export default { render };

function wordBuilder(word) {

    const div = document.createElement("div");
    div.style = "display: flex; flex-direction: column;margin-top: 50px;"

    const title = document.createElement("h1");
    title.innerText = (word[0].word).toUpperCase();
    title.className = "forAll";
    const phonetic = document.createElement("p");
    phonetic.className = "forAll";
    phonetic.innerText = word[0].phonetic;
    div.appendChild(title);
    div.appendChild(phonetic);
    console.log(word[0].phonetics);

    const audioDiv = document.createElement("div");
    audioDiv.className = "forAll";
    div.appendChild(audioDiv);

    word[0].phonetics.forEach(element => {
        let audio = document.createElement("div");
        audio.innerHTML = `
    <audio controls>
        <source src="${element.audio}" type="audio/mpeg">
    </audio>`
        audio.style = "margin: 20px;";
        audioDiv.appendChild(audio);

    });

    const meaningDiv = document.createElement("div");
    meaningDiv.className = "forAll"
    
    div.appendChild(meaningDiv);
    word[0].meanings.forEach(element => {
        const innerDiv = document.createElement("div");
        innerDiv.style = "margin: 20px; width: 500px;"
        const pos = document.createElement("h2");
        pos.innerText = element.partOfSpeech.toUpperCase();
        innerDiv.appendChild(pos);
        meaningDiv.appendChild(innerDiv);

        
        element.definitions.forEach(def => {
            const definition = document.createElement("p");
            definition.innerText = "Definition: " + def.definition;
            const example = document.createElement("p");
            example.innerText = "Example: " + def.example;
            const line = document.createElement("p");
            line.innerText = "-------------";
            innerDiv.appendChild(definition);
            innerDiv.appendChild(example);
            innerDiv.appendChild(line);
        })
        
    })




    return div;
}