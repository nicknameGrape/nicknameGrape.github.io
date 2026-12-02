import Split_Screen from "../2p_split_screen.mjs";
import JAPANESE_NAMES from "./japanese_names.mjs";
import HatDraw from "/js_modules/HatDraw.mjs";
const GAME = new Split_Screen(document.getElementById("p1"), document.getElementById("p2"));

//Elements to reference,
const divHomeless = document.getElementById("homeless");
const divListener = document.getElementById("listener");
const divToRank = document.getElementById("toRank");
const divNamesPool = document.getElementById("namesPool");;
const divGuessFirst = document.getElementById("guessFirst");
const divGuessSecond = document.getElementById("guessSecond");
const divGuessThird = document.getElementById("guessThird");
const divFirst = document.getElementById("first");
const divSecond = document.getElementById("second");
const divThird = document.getElementById("third");
const divGuessFirstClone = document.getElementById("guessFirstClone");
const divGuessSecondClone = document.getElementById("guessSecondClone");
const divGuessThirdClone = document.getElementById("guessThirdClone");
const buttonOK = document.getElementById("ok");
const divQuestion = document.getElementById("question");
const divHint = document.getElementById("hint");

const ADJECTIVES = [
	{"plain": "fast", "comparative": "faster", "superlative": "the fastest"},
	//{"plain": "slow", "comparative": "slower", "superlative": "the slowest"},
	{"plain": "smart", "comparative": "smarter", "superlative": "the smartest"},
	{"plain": "tall", "comparative": "taller", "superlative": "the tallest"},
	//{"plain": "short", "comparative": "shorter", "superlative": "the shortest"},
	{"plain": "strong", "comparative": "stronger", "superlative": "the strongest"},
	//{"plain": "young", "comparative": "younger", "superlative": "the youngest"},
	{"plain": "old", "comparative": "older", "superlative": "the oldest"},
	{"plain": "busy", "comparative": "busier", "superlative": "the busiest"},
	{"plain": "funny", "comparative": "funnier", "superlative": "the funniest"},
	{"plain": "happy", "comparative": "happier", "superlative": "the happiest"},
	{"plain": "clean", "comparative": "cleaner", "superlative": "the cleanest"},
	{"plain": "cool", "comparative": "cooler", "superlative": "the coolest"},
	{"plain": "brave", "comparative": "braver", "superlative": "the bravest"},
	{"plain": "friendly", "comparative": "friendlier", "superlative": "the friendliest"},
	{"plain": "kind", "comparative": "kinder", "superlative": "the kindest"},
	//{"plain": "shy", "comparative": "shyer", "superlative": "the shyest"},
	//{"plain": "quiet", "comparative": "quieter", "superlative": "the quietest"},
	{"plain": "loud", "comparative": "louder", "superlative": "the loudest"}

];
const PROMPT_TYPES = ["3,2,1", "1,2>3", "2>3,1", "2>3,1>2", "1>2,2>3"];

const hdNames = new HatDraw(JAPANESE_NAMES);
const hdAdjectives = new HatDraw(ADJECTIVES);
const hdPrompt = new HatDraw(PROMPT_TYPES);

let answerFirst = null;
let answerSecond = null;
let answerThird = null;
let selected = null;
let pointerDownX = null;
let pointerDownY = null;

function pointerDownHandlerName(ev) {
	console.log("PDHN");
	if (selected !== null) {
		//if name is already there, swap with selected
		let tmp = document.createElement("div");
		selected.replaceWith(tmp);
		this.replaceWith(selected);
		tmp.replaceWith(this);
		selected.classList.remove("selected");
		selected = null;
		ev.stopPropagation();
	} else {
		this.classList.add("selected");
		selected = this;
		ev.stopPropagation();
	}
	syncGuesses();
}

function pointerDownHandlerGuess(ev) {
	console.log("PDHG");
	if (selected !== null) {
		this.appendChild(selected);
		selected.classList.remove("selected");
		selected = null;
	}
	syncGuesses();
}

function syncGuesses() {
	if (divGuessFirst.firstChild) {divGuessFirstClone.innerHTML = divGuessFirst.firstChild.innerHTML} else {divGuessFirstClone.innerHTML = ""};
	if (divGuessSecond.firstChild) {divGuessSecondClone.innerHTML = divGuessSecond.firstChild.innerHTML} else {divGuessSecondClone.innerHTML = ""};
	if (divGuessThird.firstChild) {divGuessThirdClone.innerHTML = divGuessThird.firstChild.innerHTML} else {divGuessThirdClone.innerHTML = ""};
}

function setup() {
	//clear guesses
	document.querySelectorAll(".guess").forEach(function (el) {
		if (el.firstChild) {
			el.removeChild(el.firstChild)
		}
	});
	//depopulate divNamesPool
	while (divNamesPool.firstChild) {
		divNamesPool.removeChild(divNamesPool.firstChild);
	}
	//get 4 random names
	let names = [];
	for (let i=0; i<4; i++) {
		let name = hdNames.drawOne().en;
		names.push(name);
	}
	//record answers before shuffling
	answerFirst = names[0];
	divFirst.innerHTML = names[0];
	answerSecond = names[1];
	divSecond.innerHTML = names[1];
	answerThird = names[2];
	divThird.innerHTML = names[2];
	//shuffle and populate divNamesPool
	let shuffled = [];
	while (names.length > 0) {
		let rInt = Math.floor(Math.random()*names.length);
		let name = names.splice(rInt, 1)[0];
		let span = document.createElement("span");
		span.classList.add("name");
		span.addEventListener("pointerdown", pointerDownHandlerName);
		span.innerHTML = name;
		divNamesPool.appendChild(span);
	}
	//set question
	let adj = hdAdjectives.drawOne();
	let typeOfPrompt = hdPrompt.drawOne();
	divQuestion.innerHTML = "Who is "+adj.plain+"?";
	//const PROMPT_TYPES = ["3,2,1", "1,2>3", "2>3,1", "2>3,1>2", "1>2,2>3"];
	let content = "";
	if (typeOfPrompt === "3,2,1") {
		content += answerThird + " is " + adj.plain + ".";
		content += "<br>";
		content += answerSecond + " is " + adj.comparative + ".";
		content += "<br>";
		content += answerFirst + " is " + adj.superlative + ".";
	}
	if (typeOfPrompt === "1,2>3") {
		content += answerFirst + " is " + adj.superlative + ".";
		content += "<br>";
		content += answerSecond+" is "+adj.comparative+" than "+answerThird+".";
	}
	if (typeOfPrompt === "2>3,1") {
		content += answerSecond+" is "+adj.comparative+" than "+answerThird+".";
		content += "<br>";
		content += answerFirst + " is " + adj.superlative + ".";
	}
	if (typeOfPrompt === "2>3,1>2") {
		content += answerSecond+" is "+adj.comparative+" than "+answerThird+".";
		content += "<br>";
		content += answerFirst+" is "+adj.comparative+" than "+answerSecond+".";
	}
	if (typeOfPrompt === "1>2,2>3") {
		content += answerFirst+" is "+adj.comparative+" than "+answerSecond+".";
		content += "<br>";
		content += answerSecond+" is "+adj.comparative+" than "+answerThird+".";
	}
	divHint.innerHTML = content;
}

document.getElementById("guessFirst").addEventListener("pointerdown", pointerDownHandlerGuess);
document.getElementById("guessSecond").addEventListener("pointerdown", pointerDownHandlerGuess);
document.getElementById("guessThird").addEventListener("pointerdown", pointerDownHandlerGuess);

buttonOK.addEventListener("click", function (ev) {
	setup();
	GAME.swap();
});

window.addEventListener("keydown", function (ev) {
	if (ev.key === "Enter") {
		setup();
	}
});

setup();
