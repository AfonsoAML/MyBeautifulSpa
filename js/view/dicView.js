async function render(onClick) {
    const container = document.querySelector('#container');
    container.innerHTML = "";
    container.style = "display: flex; flex-direction: column; justify-content: center; align-items: center;";
    const form = document.createElement("form");
    const input = document.createElement("input");
    const button = document.createElement("input");
    form.addEventListener("submit", (e) => {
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
        if (element.audio !== "") {
            let audio = document.createElement("div");
            audio.innerHTML = `
    <audio controls>
        <source src="${element.audio}" type="audio/mpeg">
    </audio>`;
            audio.style = "margin: 20px;";
            audioDiv.appendChild(audio);
        }
    });

    const meaningDiv = document.createElement("div");
    meaningDiv.className = "forAll";
    meaningDiv.style = "width: 1500px;";
    const meaningText = document.createElement("h2");
    meaningText.className = "forAll";
    meaningText.textContent = "Meaning";
    div.appendChild(meaningText);

    div.appendChild(meaningDiv);
    word[0].meanings.forEach(element => {
        const innerDiv = document.createElement("div");
        innerDiv.style = `margin: 20px;
                        width: 500px;
                        overflow-y: scroll;
                        height: 600px;
                        border: 2px ridge lightgray; 
                        padding: 10px;`;
        const pos = document.createElement("h3");
        pos.innerText = element.partOfSpeech.toUpperCase();
        innerDiv.appendChild(pos);
        meaningDiv.appendChild(innerDiv);


        element.definitions.forEach(def => {
            const definition = document.createElement("p");
            definition.innerText = "Definition: " + def.definition;
            innerDiv.appendChild(definition);
            if (hasExample(def)) {
                const example = document.createElement("p");
                example.innerText = "Example: " + def.example;
                innerDiv.appendChild(example);
            }
            const line = document.createElement("p");
            line.innerText = "-------------";
            innerDiv.appendChild(line);
        })

    })
   
    const tableDiv = document.createElement("div");
    tableDiv.className = "forAll";
    div.appendChild(tableDiv);
    const table = document.createElement("table");
    const header = document.createElement("tr");
    header.innerHTML = `<th>Synonyms</th>
                        <th>Antonyms</th>`
    table.appendChild(header);
    tableDiv.appendChild(table);

    for(let i = 0; i < (whoIsBigger((word[0].meanings[1].synonyms),(word[0].meanings[1].antonyms))).length; i++){
        const tr = document.createElement("tr");
        tr.innerHTML= `<td>${word[0].meanings[1].synonyms[i]}</td>
                        <td>${word[0].meanings[1].antonyms[i]}</td>`;
        table.appendChild(tr);
    }    

    return div;
}


function hasExample(object) {
        let arr = Object.keys(object).filter(prop => prop === "example");
        return arr.length;
}

function whoIsBigger(arr1,arr2){
    if(arr1.length < arr2.length){
        return arr2;
    } else {
        return arr1;
    }
}