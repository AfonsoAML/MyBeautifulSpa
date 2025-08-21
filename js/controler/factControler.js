import uselessFactService from "../service/uselessFactService.js";
import factView from "../view/factView.js";

export async function init(){
    const fact = uselessFactService.factOfTheDayGenerator();
    const factt = await fact;
    factView.render(factt.text,uselessFactService.randomFactGenerator);
}