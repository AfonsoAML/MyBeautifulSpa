async function randomFactGenerator(language = "en"){
    const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random?language="+language);
    const text = await response.json();
    return text;
} 

async function factOfTheDayGenerator(){
    const factOfTheDay = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/today");
    const text = await factOfTheDay.json();
    return text;
}

export default {factOfTheDayGenerator , randomFactGenerator};

