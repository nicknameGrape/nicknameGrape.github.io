import Split_Screen from "../2p_split_screen.mjs";
import HatDraw from "../../js_modules/HatDraw.mjs";
import ThirdPerson from "./mike_likes_bikes.mjs";
import presentProgressiveGenerator from "./present_progressive.mjs";
import NAMES from "./names.mjs";
import VERBS from "./verbs.mjs";

class Sentence {
	constructor() {
		let tense = hdTenses.drawOne();
		let verb = null;
		if (tense === "present" || tense === "past") {
			while (verb === null) {
				let rVerb = hdVerbs.drawOne();
				if (rVerb[tense] !== "") {
					verb = rVerb;
				}
			}
		}
		let type = hdTypes.drawOne();
		let subject = hdSubjects.drawOne();
		if (subject === "I" && type.indexOf("question") !== -1) {
			console.log("!!!no rhetorical questions, please");
			subject = "you";
		}
		if (subject === "we" && type.indexOf("question") !== -1) {
			console.log("!!!no rhetorical questions, please");
			subject = "they";
		}
		let do_or_does = (subject === "he" || subject === "she")?"does":"do";
		let subjectRich = richSubject(subject);
		console.log(tense, type, subject, verb);
		let sentence = "";
		switch (tense) {
			case "present":
				switch (type) {
					case "statement":
						if (subject !== "he" && subject !== "she") {
							sentence = `${subjectRich} ${verb.present} ${verb.tail}.`;
						} else {
							sentence = `${subjectRich} ${verb.third_person} ${verb.tail}.`;
						}
						break;
					case "yes_no_question":
						sentence = `${do_or_does} ${subjectRich} ${verb.present} ${verb.tail}?`;
						break;
					case "wh_question":
						let wh_choice = null; //this will choose a random available wh type
						while (wh_choice === null) {
							let rWh = hdWh.drawOne();
							if (verb[rWh] !== "") {
								wh_choice = rWh;
							}
						}
						switch (wh_choice) {
							case "what":
								sentence = `${verb.what} ${do_or_does} ${subjectRich} ${verb.present}?`;
								break;
							case "how_many":
								sentence = `${verb.how_many} ${do_or_does} ${subjectRich} ${verb.present}?`;
								break;
							case "who":
								sentence = `Who ${verb.third_person} ${verb.tail}?`;
								break;
							default:
								sentence = `${verb[wh_choice]} ${do_or_does} ${subjectRich} ${verb.present} ${verb.tail}?`;
								break;
						}
				}
				break;
			case "past":
				switch (type) {
					case "statement":
						sentence = `${subjectRich} ${verb.past} ${verb.tail}.`;
						break;
					case "yes_no_question":
						sentence = `did ${subjectRich} ${verb.present} ${verb.tail}?`;
						break;
					case "wh_question":
						let wh_choice = null; //this will choose a random available wh type
						while (wh_choice === null) {
							let rWh = hdWh.drawOne();
							if (verb[rWh] !== "") {
								wh_choice = rWh;
							}
						}
						console.log(wh_choice, verb[wh_choice]);
						switch (wh_choice) {
							case "what":
								sentence = `${verb.what} did ${subjectRich} ${verb.present}?`;
								break;
							case "how_many":
								sentence = `${verb.how_many} did ${subjectRich} ${verb.present}?`;
								break;
							case "who":
								sentence = `Who ${verb.past} ${verb.tail}?`;
								break;
							default:
								sentence = `${verb[wh_choice]} did ${subjectRich} ${verb.present} ${verb.tail}?`;
								break;
						}
				}
				break;
			case "present_progressive":
				sentence = presentProgressiveGenerator(subject, type);
				sentence = sentence.replace(subject, subjectRich);
				break;
		}
		this.sentence = sentence;
	}

	render() {
		document.getElementById("prompt").innerHTML = this.sentence.charAt(0).toUpperCase() + this.sentence.slice(1);
	}

	add_to_words() {
		let noPunctuation = this.sentence.slice(0,-1); //remove punctuation first
		noPunctuation.split(" ").forEach(function (word) {
			let button = document.createElement("button");
			button.value = word;
			button.innerHTML = word;
			button.classList.add("word");
			button.addEventListener("pointerdown", buttonWordPointerdownHander);
			divWords.appendChild(button);
		});
	}
}

function richSubject (subject) {
	if (subject === "he" || subject === "she") {
		if (Math.random() < .5) {
			return subject;
		} else {
			return hdNames.drawOne();
		}
	} else if (subject === "yous") {
		let yousType = hdYous.drawOne();
		if (yousType !== "you and name") {
			return yousType;
		} else {
			return "you and "+hdNames.drawOne();
		}
	} else if (subject === "we") {
		return hdWes.drawOne();
	} else if (subject === "they") {
		let theysType = hdTheys.drawOne();
		if (theysType === "they") {
			return "they";
		} else {
			return hdNames.drawOne()+" and "+hdNames.drawOne();
		}
	} else {
		return subject;
	}
}

function setup() {
	quiz = new Sentence();
	wrong = new Sentence();
	quiz.render();
	//clear old words
	while (divWords.firstChild) {
		divWords.removeChild(divWords.firstChild);
	}
	while (divSentence.firstChild) {
		divSentence.removeChild(divSentence.firstChild);
	}
	while (divSentenceClone.firstChild) {
		divSentenceClone.removeChild(divSentenceClone.firstChild);
	}
	quiz.add_to_words();
	wrong.add_to_words();
	//shuffle them around
	let divTemp = document.createElement("div");
	let allWordButtons = Array.from(document.querySelectorAll(".word"));
	console.log(allWordButtons);
	while (allWordButtons.length > 0) {
		let rButton = allWordButtons.splice([Math.floor(Math.random()*allWordButtons.length)], 1)[0];
		divTemp.appendChild(rButton);
	}
	while (divTemp.firstChild) {
		divWords.appendChild(divTemp.firstChild);
	}
	//add punctuation buttons at the end;
	let buttonPeriod = document.createElement("button");
	let buttonQuestionMark = document.createElement("button");
	buttonPeriod.value = ".";
	buttonPeriod.innerHTML = ".";
	buttonPeriod.classList.add("word");
	buttonPeriod.addEventListener("pointerdown", buttonWordPointerdownHander);
	buttonQuestionMark.value = "?";
	buttonQuestionMark.innerHTML = "?";
	buttonQuestionMark.classList.add("word");
	buttonQuestionMark.addEventListener("pointerdown", buttonWordPointerdownHander);
	divWords.append(buttonPeriod);
	divWords.append(buttonQuestionMark);
}

function buttonWordPointerdownHander(ev) {
	this.disabled = true;
	if (divSentence.textContent === "") {
		divSentence.innerHTML += this.value.charAt(0).toUpperCase() + this.value.slice(1);
		divSentenceClone.innerHTML += this.value.charAt(0).toUpperCase() + this.value.slice(1);
	} else {
		if (this.value === "." || this.value === "?") {
			divSentence.innerHTML += this.value;
			divSentenceClone.innerHTML += this.value;
		} else {
			divSentence.innerHTML += " "+this.value;
			divSentenceClone.innerHTML += " "+this.value;
		}
	}
}

const TENSES = ["present", "past", "present_progressive"];
const TYPES = ["statement", "statement", "statement", "yes_no_question", "yes_no_question", "wh_question"];//weighted towards statements, then yes/no questions, then wh- questions
const SUBJECTS = ["I", "you", "he", "she", "yous", "we", "they"];  //"yous" refers to the plural you
const hdTenses = new HatDraw(TENSES);
const hdTypes = new HatDraw(TYPES);
const hdSubjects = new HatDraw(SUBJECTS);
const hdNames = new HatDraw(NAMES);
const hdYous = new HatDraw(["you all", "you two", "you and name"]);
const hdWes = new HatDraw(["we", "you and I"]);
const hdTheys = new HatDraw(["they", "name and name"]);
const hdVerbs = new HatDraw(VERBS);
const hdWh = new HatDraw(["who", "what", "what_time", "when", "where", "why", "how_much", "how_many", "how_often", "how_long"]);
const GAME = new Split_Screen(document.getElementById("p1"), document.getElementById("p2"));
const divWords = document.getElementById("words");
const divSentence = document.getElementById("sentence");
const divSentenceClone = document.getElementById("sentence_clone");

let quiz = null;
let wrong = null;

document.addEventListener("keydown", function (ev) {
	if (ev.key === "Enter") {
		setup();
	}
});

document.getElementById("ok").addEventListener("pointerdown", function () {
	GAME.swap();
	setup();
});

document.getElementById("erase").addEventListener("pointerdown", function () {
	while (divSentence.firstChild) {
		divSentence.removeChild(divSentence.firstChild);
	}
	while (divSentenceClone.firstChild) {
		divSentenceClone.removeChild(divSentenceClone.firstChild);
	}
	document.querySelectorAll(".word").forEach(button => button.disabled = false);
});

setup();

