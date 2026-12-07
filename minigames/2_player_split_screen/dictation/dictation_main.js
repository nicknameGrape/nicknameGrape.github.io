import HatDraw from "../../js_modules/HatDraw.mjs";
import ThirdPerson from "./mike_likes_bikes.mjs";
import NAMES from "./names.mjs";
import VERBS from "./verbs.mjs";

class Quiz {
	constructor() {
		let tense = hdTenses.drawOne();
		let type = hdTypes.drawOne();
		let subject = hdSubjects.drawOne();
		let subjectRich = richSubject(subject);
		let verb = hdVerbs.drawOne();
		let sentence = "";
		switch (tense) {
			case "present":
				let do_or_does = (subject === "he" || subject === "she")?"does":"do";
				switch (type) {
					case "statement":
						if (subject !== "he" && subject !== "she") {
							sentence = `${subjectRich} ${verb.present} ${verb.tail}.`;
						} else {
							sentence = `${subjectRich} ${verb.third_person} ${verb.tail}.`;
						}
						break;
					case "yes_no_question":
						if (subject === "I" || subject === "we") { //yes/no questions with I and we are weird
							sentence = `${do_or_does} you ${verb.present} ${verb.tail}?`; //replace them with you
						} else {
							sentence = `${do_or_does} ${subjectRich} ${verb.present} ${verb.tail}?`;
						}
						break;
					case "wh_question":
						if (subject === "I" || subject === "we") { //wh- questions with I and we are weird
							sentence = `${hdWh.drawOne()} ${do_or_does} you ${verb.present}?`;
						} else {
							sentence = `${hdWh.drawOne()} ${do_or_does} ${subjectRich} ${verb.present}?`;
						}
						break;
				}
				break;
			case "past":
				switch (type) {
					case "statement":
						sentence = `${subjectRich} ${verb.past} ${verb.tail}.`;
						break;
					case "yes_no_question":
						sentence = `Did ${subjectRich} ${verb.present} ${verb.tail}?`;
						break;
					case "wh_question":
						sentence = `${hdWh.drawOne()} did ${subjectRich} ${verb.present}?`;
						break;
				}
				break;
			case "present_progressive":
				switch (type) {
					case "statement":
						break;
					case "yes_no_question":
						break;
					case "wh_question":
						break;
				}
				break;
		}
		console.log(sentence.charAt(0).toUpperCase()+sentence.slice(1));
	}
}

function setup() {
	new Quiz();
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

const TENSES = ["present", "present", "past", "present_progressive"]; //weighted toward present tense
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
const hdWh = new HatDraw(["Who", "What", "When", "Where", "Why", "How", "How many"]);

setup();

document.addEventListener("keydown", function (ev) {
	if (ev.key === "Enter") {
		setup();
	}
});
