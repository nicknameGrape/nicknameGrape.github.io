import HatDraw from "/js_modules/HatDraw.mjs";

const TAILS = [
	"playing baseball",
	"playing basketball",
	"playing soccer",
	"playing tennis",
	"playing volleyball",
	"playing table tennis",
	"swimming",
	"running",
	"playing the piano",
	"playing the guitar",
	"having a bad day",
	"having a good day",
	"listening to music",
	"walking",
	"skydiving",
	"cooking",
	"looking for my key",
	"drinking",
	"eating",
	"shopping",
	"talking",
	"watching TV",
	"reading",
	"helping my family",
	"cleaning",
	"visiting family",
	"riding the train",
	"studying",
	"baking",
	"camping",
	"fishing",
	"hiking",
	"doing my homework",
	"going to bed",
	"having a snack",
	"walking my dog",
	"thinking",
	"traveling",
	"taking pictures",
	"writing a letter",
	"resting",
	"planning a party",
	"using the Internet"
];
const hdTails = new HatDraw(TAILS);

export default function (subject, type) {
	let tail = hdTails.drawOne();
	let aux_verb;
	switch (subject) {
		case "I":
			aux_verb = "am";
			break;
		case "you":
			aux_verb = "are";
			break;
		case "he":
			aux_verb = "is";
			break;
		case "she":
			aux_verb = "is";
			break;
		case "yous":
			aux_verb = "are";
			break;
		case "we":
			aux_verb = "are";
			break;
		case "they":
			aux_verb = "are";
			break;
	}
	switch (type) {
		case "statement":
			return `${subject} ${aux_verb} ${tail}.`;
			break;
		case "yes_no_question":
			return `${aux_verb} ${subject} ${tail}?`;
			break;
		case "wh_question":
			return `What ${aux_verb} ${subject} doing?`;
			break;
	}
}
