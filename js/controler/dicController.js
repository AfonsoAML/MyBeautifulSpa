import dicService from "../service/dicService.js";
import dicView from "../view/dicView.js";

export function init() {
    dicView.render(dicService.getWordDefenition);
}

