

async function getWordDefenition(word) {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const json = await response.json();
    return json;
}

export default {getWordDefenition};
