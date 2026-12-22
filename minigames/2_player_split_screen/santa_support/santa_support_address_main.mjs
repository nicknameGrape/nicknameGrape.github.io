import IMAGE_LIBRARY from "/image_library/image_library.mjs"
import Loader from "/js_modules/Loader.mjs"
import HatDraw from "/js_modules/HatDraw.mjs"
import fitImage from "/js_modules/fitImage.mjs"
import fitText from "/js_modules/fitText.mjs"
import GAME from "../2p_split_screen.mjs"

const PRESENTS = [
	"0080_monkey_01.png",
	"0083_horse_01.png",
	"0087_dog_01.png",
	"0088_cat_01.png",
	"0089_hamster_01.png",
	"0090_rabbit_01.png",
	"0091_pig_01.png",
	"0092_sheep_01.png",
	"0094_mouse_01.png",
	"0104_squid_01.png",
	"0105_octopus_01.png",
	"0106_crab_01.png",
	"0107_shrimp_01.png",
	"0110_turtle_01.png",
	"0111_pigeon_01.png",
	"0118_frog_01.png",
	"0119_snail_01.png",
	"0120_snake_01.png",
	"0121_butterfly_01.png",
	"0122_beetle_01.png",
	"0128_stagbeetle_01.png",
	"0133_fish_01.png",
	"0134_bird_01.png",
	"0135_melon_01.png",
	"0136_watermelon_01.png",
	"0137_strawberry_01.png",
	"0138_banana_01.png",
	"0139_apple_01.png",
	"0140_orange_01.png",
	"0141_grapes_01.png",
	"0142_peach_01.png",
	"0143_grapefruit_01.png",
	"0144_pineapple_01.png",
	"0145_cherry_01.png",
	"0146_kiwifruit_01.png",
	"0147_lemon_01.png",
	"0148_carrot_01.png",
	"0149_cucumber_01.png",
	"0150_cabbage_01.png",
	"0151_potato_01.png",
	"0152_sweetpotato_01.png",
	"0153_onion_01.png",
	"0154_tomato_01.png",
	"0155_corn_01.png",
	"0156_greenpepper_01.png",
	"0157_pumpkin_01.png",
	"0158_eggplant_01.png",
	"0159_turnip_01.png",
	"0167_egg_01.png",
	"0185_cheese_01.png",
	"0193_juice_01.png",
	"0195_milk_01.png",
	"0196_tea_01.png",
	"0197_greentea_01.png",
	"0198_coffee_01.png",
	"0200_cake_01.png",
	"0201_icecream_01.png",
	"0202_donut_01.png",
	"0203_pudding_01.png",
	"0204_jelly_01.png",
	"0205_parfait_01.png",
	"0221_baseball_01.png",
	"0222_bat_01.png",
	"0223_glove_01.png",
	"0224_soccerball_01.png",
	"0225_ball_01.png",
	"0313_book_01.png",
	"0314_notebook_01.png",
	"0315_pencil_01.png",
	"0316_pen_01.png",
	"0318_eraser_01.png",
	"0319_pencilcase_01.png",
	"0320_ruler_01.png",
	"0321_triangle_01.png",
	"0322_protractor_01.png",
	"0323_scissors_01.png",
	"0324_glue_01.png",
	"0325_paper_01.png",
	"0326_compasses_01.png",
	"0327_crayon_01.png",
	"0328_paint_01.png",
	"0329_brush_01.png",
	"0332_dictionary_01.png",
	"0336_map_01.png",
	"0337_globe_01.png",
	"0338_computer_01.png",
	"0339_ink_01.png",
	"0341_piano_01.png",
	"0342_accordion_01.png",
	"0343_harmonica_01.png",
	"0344_xylophone_01.png",
	"0345_recorder_01.png",
	"0346_guitar_01.png",
	"0347_violin_01.png",
	"0348_tambourine_01.png",
	"0349_drum_01.png",
	"0350_castanets_01.png",
	"0351_triangle_01.png",
	"0352_mat_01.png",
	"0353_beaker_01.png",
	"0354_microscope_01.png",
	"0355_skeleton_01.png",
	"0356_bag_01.png",
	"0454_TV_01.png",
	"0455_washingmachine_01.png",
	"0456_vacuumcleaner_01.png",
	"0457_telephone_01.png",
	"0458_refrigerator_01.png",
	"0459_kettle_01.png",
	"0460_fryingpan_01.png",
	"0461_cup_01.png",
	"0462_glass_01.png",
	"0463_fork_01.png",
	"0464_knife_01.png",
	"0465_spoon_01.png",
	"0466_box_01.png",
	"0467_trashcan_01.png",
	"0469_mat_01.png",
	"0470_calendar_01.png",
	"0471_mirror_01.png",
	"0474_CD_01.png",
	"0475_newspaper_01.png",
	"0477_clock_01.png",
	"0478_watch_01.png",
	"0479_camera_01.png",
	"0480_umbrella_01.png",
	"0481_toothbrush_01.png",
	"0482_T-shirt_01.png",
	"0483_sweater_01.png",
	"0484_shirt_01.png",
	"0485_pants_01.png",
	"0486_skirt_01.png",
	"0487_cap_01.png",
	"0488_hat_01.png",
	"0489_shoes_01.png",
	"0490_socks_01.png",
	"0491_glasses_01.png",
	"0492_gloves_01.png",
	"0493_handkerchief_01.png",
	"0573_flower_01.png",
	"0574_morningglory_01.png",
	"0575_sunflower_01.png",
	"0576_dandelion_01.png",
	"0577_rose_01.png",
	"0586_car_01.png",
	"0596_bike_01.png",
	"0597_motorcycle_01.png",
	"0598_unicycle_01.png",
	"0600_sailboat_01.png"
];
const NAMES = [
	"Ai",
	"Akiko",
	"Akira",
	"Atsuko",
	"Atsushi",
	"Aya",
	"Ayako",
	"Chie",
	"Daisuke",
	"Eri",
	"Hideki",
	"Hiroaki",
	"Hiroko",
	"Hiromi",
	"Hiroshi",
	"Hiroyuki",
	"Hitomi",
	"Jun",
	"Junko",
	"Kanako",
	"Kaori",
	"Kayoko",
	"Kazuko",
	"Kazuo",
	"Keiko",
	"Kenichi",
	"Kenji",
	"Koji",
	"Kumiko",
	"Kyoko",
	"Mai",
	"Makiko",
	"Makoto",
	"Mari",
	"Mariko",
	"Masahiro",
	"Masaki",
	"Masako",
	"Masami",
	"Masayuki",
	"Mayumi",
	"Megumi",
	"Michiko",
	"Miho",
	"Mika",
	"Miki",
	"Minoru",
	"Miyuki",
	"Naoki",
	"Naoko",
	"Naomi",
	"Noriko",
	"Reiko",
	"Rie",
	"Sachiko",
	"Satoshi",
	"Shigeru",
	"Shinji",
	"Takahiro",
	"Takashi",
	"Takayuki",
	"Takeshi",
	"Tetsuya",
	"Tomoko",
	"Tomomi",
	"Toshio",
	"Toshiyuki",
	"Yasuhiro",
	"Yoko",
	"Yoshiko",
	"Yuji",
	"Yuka",
	"Yukari",
	"Yuki",
	"Yukiko",
	"Yuko",
	"Yumi",
	"Yumiko",
	"Yusuke",
	"Yutaka"
]
const hdHundreds = new HatDraw([100, 200, 300, 400, 500, 600, 700, 800, 900]);
const hdStreets = new HatDraw(["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th", "13th", "14th", "15th", "16th", "17th", "18th", "19th", "20th", "21st", "22nd", "23rd", "24th", "25th", "26th", "27th", "28th", "29th", "30th", "31st"]);
const LOADER = new Loader("/image_library/images/");
console.log(IMAGE_LIBRARY.find((o) => o.text === "house"));
const IMG_HOUSE = LOADER.newImageAsset(IMAGE_LIBRARY.find(o => o.text === "house").src, setup);

function setup() {
	//generate new houses
	const hdTens = new HatDraw([0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
	let street = hdStreets.drawOne();
	let hundredValue = hdHundreds.drawOne();
	choicesHouses.forEach(function (el) {
		let canvas = el.firstChild;
		let context = canvas.getContext("2d");
		let address = hundredValue + hdTens.drawOne();
		context.clearRect(0, 0, context.canvas.width, context.canvas.height);
		context.fillStyle = "gold";
		fitText(context, address, canvas.width/4, canvas.height/8, canvas.width*3/4, canvas.height/2);
		context.fillStyle = "green";
		context.fillRect(canvas.width*.25, canvas.height*.6, canvas.width*.75, canvas.height*.3);
		context.fillStyle = "white";
		fitText(context, street + " Street", canvas.width/4, canvas.height/2, canvas.width*3/4, canvas.height/2);
		context.fillStyle = "black";
		fitImage(context, IMG_HOUSE, 0, 0, canvas.width/4, canvas.height);
	});
	contextHouseClone.clearRect(0, 0, canvasHouseClone.width, canvasHouseClone.height);
	contextHouseClone.drawImage(choicesHouses[Math.floor(Math.random()*4)].firstChild, 0, 0, canvasHouseClone.width, canvasHouseClone.height);
	choicesHouses.forEach(button => button.disabled = false);
	divHouse.style.display = "grid";
	buttonsConfirmHouse.forEach(button => button.disabled = true);
	contextHouse.clearRect(0, 0, canvasHouse.width, canvasHouse.height);
	wrapperHouse.style.display = "flex";
	//setup present div
	wrapperChoice.style.display = "none";
	divSearch.style.display = "none";
	buttonsConfirmPresent.forEach(button => button.disabled = true);
	choices.forEach(function (el) {
		let p = hdPresent.drawOne();
		console.log(el.firstChild, p);
		el.firstChild.src = "/minigames/presents/img_gifts/"+p;
	});
	imgChoice.src = ""; //erase previous image
	imgPresent.src = "/minigames/presents/img_gifts/"+hdPresent.drawOne();
	hdChoices.drawOne().firstChild.src = imgPresent.src;
	//setup writing div
	wrapperWriting.style.display = "none";
	spanName.innerHTML = hdName.drawOne();
	divWrite.style.display = "none";
	contextWriting.clearRect(0, 0, canvasWriting.width, canvasWriting.height);
	contextWritten.clearRect(0, 0, canvasWritten.width, canvasWritten.height);
	buttonsConfirmWriting.forEach(button => button.disabled = true);
}

function resizeHander(ev) {
	let rect = canvasWriting.getBoundingClientRect();
	canvasWriting.width = rect.right - rect.left;
	canvasWriting.height = rect.bottom - rect.top;
	console.log(canvasWriting);
}

function housePointerdownHandler(ev) {
	contextHouse.clearRect(0, 0, canvasHouse.width, canvasHouse.height);
	contextHouse.drawImage(ev.target, 0, 0, canvasHouse.width, canvasHouse.height);
	choicesHouses.forEach(button => button.disabled = true);
	buttonsConfirmHouse.forEach(button => button.disabled = false);
}

function choicePointerdownHandler(ev) {
	imgChoice.src = ev.target.src;
	choices.forEach(button => button.disabled = true);
	buttonsConfirmPresent.forEach(button => button.disabled = false);
}

function acceptHouseHandler(ev) {
	choices.forEach(button => button.disabled = false);
	divHouse.style.display = "none";
	wrapperHouse.style.display = "none";
	divSearch.style.display = "grid";
	wrapperChoice.style.display = "flex";
	divWrite.style.display = "none";
	resizeHander();
}

function rejectHouseHandler(ev) {
	contextHouse.clearRect(0, 0, canvasHouse.width, canvasHouse.height);
	choicesHouses.forEach(button => button.disabled = false);
	buttonsConfirmHouse.forEach(button => button.disabled = true);
}

function acceptPresentHandler(ev) {
	buttonsConfirmPresent.forEach(button => button.disabled = true);
	buttonsConfirmWriting.forEach(button => button.disabled = false);
	wrapperChoice.style.display = "none";
	wrapperWriting.style.display = "flex";
	divSearch.style.display = "none";
	divWrite.style.display = "flex";
	resizeHander();
}

function rejectPresentHandler(ev) {
	imgChoice.src = "";
	choices.forEach(button => button.disabled = false);
	buttonsConfirmPresent.forEach(button => button.disabled = true);
}

function acceptWritingHandler(ev) {
	divP1.appendChild(divP2.children[0]);
	divP2.appendChild(divP1.children[0]);
	setup();
}

function rejectWritingHandler(ev) {
	contextWriting.clearRect(0, 0, canvasWriting.width, canvasWriting.height);
	contextWritten.clearRect(0, 0, canvasWritten.width, canvasWritten.height);
}

function canvasTouchHandler(ev) {
	function drawArc(x, y) {
		console.log("drawing!!", x, y, prevPoint);
		contextWriting.beginPath();
		contextWriting.arc(x, y, 4, 0, 2*Math.PI);
		//gothic stylus
		//contextWriting.ellipse(x, y, 6, 2, -Math.PI/4, 0, 2*Math.PI);
		contextWriting.fill();
	}
	let x = ev.offsetX;
	let y = ev.offsetY;
	contextWriting.save();
	contextWriting.lineWidth = 8;
	contextWriting.scale(canvasWriting.width/canvasWriting.clientWidth, canvasWriting.height/canvasWriting.clientHeight);
	if (ev.type === "pointerdown") {
		prevPoint = [x, y];
		drawArc(x, y);
	} else if (ev.type === "pointerup") {
		prevPoint = null;
	} else if (ev.type === "pointermove") {
		if (prevPoint !== null) {
			contextWriting.beginPath();
			contextWriting.moveTo(prevPoint[0], prevPoint[1]);
			contextWriting.lineTo(x, y);
			contextWriting.stroke();
			//here is code for a gothic stylus:
			//contextWriting.moveTo(prevPoint[0]+Math.cos(-Math.PI/4)*6, prevPoint[1]+Math.sin(-Math.PI/4)*6);
			//contextWriting.lineTo(x+Math.cos(-Math.PI/4)*6, y+Math.sin(-Math.PI/4)*6);
			//contextWriting.lineTo(x-Math.cos(-Math.PI/4)*6, y-Math.sin(-Math.PI/4)*6);
			//contextWriting.lineTo(prevPoint[0]-Math.cos(-Math.PI/4)*6, prevPoint[1]-Math.sin(-Math.PI/4)*6);
			//contextWriting.fill();
			drawArc(x, y);
			prevPoint = [x, y];
		}
	}
	contextWriting.restore();
	//contextWriting.fillRect(ev.offsetX*w/h, ev.offsetY*h/w, 10, 10);
	contextWritten.drawImage(canvasWriting, 0, 0, canvasWritten.width, canvasWritten.height);
}

const hdPresent = new HatDraw(PRESENTS);
const hdName = new HatDraw(NAMES);
const imgPresent = document.getElementById("imgPresent");
const spanName = document.getElementById("name");
const choicesHouses = Array.from(document.getElementsByClassName("choiceHouse"));
const imgChoice = document.getElementById("imgChoice");
const choices = Array.from(document.getElementsByClassName("choice"));
const buttonsConfirmHouse = Array.from(document.getElementsByClassName("confirmHouse"));
const buttonsConfirmPresent = Array.from(document.getElementsByClassName("confirmPresent"));
const buttonsConfirmWriting = Array.from(document.getElementsByClassName("confirmWriting"));
const hdChoices = new HatDraw(choices);
const divHouse = document.getElementById("chooseHouse");
const canvasHouse = document.getElementById("canvasHouse");
const contextHouse = canvasHouse.getContext("2d");
const canvasHouseClone = document.getElementById("canvasHouseClone");
const contextHouseClone = canvasHouseClone.getContext("2d");
const divSearch = document.getElementById("choosePresent");
const divWrite = document.getElementById("writeName");
const canvasWriting = document.getElementById("canvasWriting");
const canvasWritten = document.getElementById("canvasWritten");
const contextWriting = canvasWriting.getContext("2d");
const contextWritten = canvasWritten.getContext("2d");
const divP1 = document.getElementById("p1");
const divP2 = document.getElementById("p2");
const divElf = document.getElementById("elf");
const divSanta = document.getElementById("santa");
choicesHouses.forEach(button => button.addEventListener("pointerdown", housePointerdownHandler));
choices.forEach(button => button.addEventListener("pointerdown", choicePointerdownHandler));
window.addEventListener("keydown", function (ev) {
	if (ev.key === " ") {setup();}
});
document.getElementById("acceptHouse").addEventListener("pointerdown", acceptHouseHandler);
document.getElementById("rejectHouse").addEventListener("pointerdown", rejectHouseHandler);
document.getElementById("acceptPresent").addEventListener("pointerdown", acceptPresentHandler);
document.getElementById("rejectPresent").addEventListener("pointerdown", rejectPresentHandler);
document.getElementById("acceptWriting").addEventListener("pointerdown", acceptWritingHandler);
document.getElementById("rejectWriting").addEventListener("pointerdown", rejectWritingHandler);

let prevPoint = null;
canvasWriting.addEventListener("pointerdown", canvasTouchHandler);
canvasWriting.addEventListener("pointerup", canvasTouchHandler);
canvasWriting.addEventListener("pointermove", canvasTouchHandler);

