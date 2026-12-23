(function () {
'use strict';

const populationTable = {
	choices: [
		[1, 3, 'Village'],
		[4, 7, 'Town'],
		[8, 9, 'City'],
		[10, 10, 'Large city']
	],
	maxChoice: 10
};

const governmentTable = {
	choices: [
		[0, 0, "As needed"],
		[1, 2, "Eldest"],
		[3, 4, "Elected Head"],
		[5, 6, "Elected council"],
		[7, 7, "Lottery"],
		[8, 9, "Hereditary council"],
		[10, 11, "Hereditary ruler"]
	],
	maxChoice: 10,
	modifier: (state) => {
		console.log(state);
		if(state.Population === "Village") {
			return -1;
		}

		if(state.Population === "City"
			|| state.Population === "Large city") {
			return 1;
		}

		return 0;
	}
};

const rulingAttitude = [
	"Resistant to change",
	"Secretive",
	"Cynical",
	"Lazy",
	"Inexperienced",
	"Crude",
	"Forgetful",
	"Generous",
	"Meticulous",
	"Idealistic"
];

const environment = [
	'Forest',
	'Valley',
	'Coast',
	'Cliff',
	'Wasteland',
	'Plains',
	'Trees',	
	'Hills'
];

const sights = [
	'Greenery',
	'Festive colours',
	'Drab buildings',
	'Gleaming buildings'
];


const sounds = [
	'Running water',
	'Birds',
	'Market hawkers',
	'Clanging metal',
	'Children',
	'Livestock'
	];

const smells = [
	"Animals",
	"Cookfires",
	"Forest",
	"Water",
	"Speciality goods",
	"Waste"
];

const threats = [
	'Famine',
	'Drought',
	'Monsters',
	"Natural disaster",
	"Bandits",
	"Plague",
	"Unfair treatment",
	"Missing people",
	"Vermin",
	"Isolated"
];

const buildingTable = {
	maxChoice: 6,
	choices: [
		[1, 1, "Bridge"],
		[2, 2, "Market"],
		[3, 3, "Shrine"],
		[4, 4, "Speciality production"],
		[5, 5, "Civic center"],
		[6, 6, "Monument"],
		[7, 7, "Castle"]
	],
	modifier: function(state) {
		if(state.Population === "City"
			|| state.Population === "Large city") {
			return 1;
		}

		return 0;
	}
};

const specialityGoods = {
	choices: [
		"Cotton, wool and flax",
		"Grain, vegetables and staples",
		"Raw metal",
		"Lumber",
		"Wine, ale and spirits",
		"Furs, hides, cloth",
		"Livestock and pets",
		"Leather goods",
		"Wooden goods",
		"Housewares",
		"Herbs, salt, spices and sugar",
		"Clothing, armour and weapons",
		"Exotic fruits",
		"Painting and sculpture",
		"Jewelery",
		"Perfumes and potions",
		"Scrolls and books",
		"Magical items",
	],
	defaultUpperLimit: 10,
	modifier: function(state) {
		const modifiers = [
			["Town", 2],
			["City", 5],
			["Large city", 8]
		];

		function reducer(currentModifer, [size, modifier]) {
			if(state['Population'] === size) {
				return modifier;
			}
			
			return currentModifer;
		}

		return modifiers.reduce(reducer, 0);
	}	
};

var data = {
	populationTable,
	governmentTable,
	environment,
	sights,
	sounds,
	rulingAttitude,
	buildingTable,
	specialityGoods,
	threats,
	smells
};

function pickBetween(lower, upper) {
	return lower + Math.floor(Math.random() * upper);
}

function selectOne(key, array, state) {
	console.log(state);
	const l = array.length;
	const value = array[Math.floor(Math.random() * l)];
	state[key] = value;
	return state
}

function selectFromTable(key, choicesTable, state) {
	let choice = 1 + Math.floor(Math.random() * choicesTable.maxChoice);

	//console.log(choice);
	if(choicesTable.modifier) {
		choice = choice + choicesTable.modifier(state);
	}
	//console.log(choice);

	const entry = choicesTable.choices.find((row) => row[0] <= choice && choice <= row[1]);

	if(entry) {
		state[key] = entry[2];
	}

	return state;
}

function selectOneWithModifier(key, table, state) {
	const modifier = table.modifier ? table.modifier(state) : 0;

	const goods = table.choices[pickBetween(0, table.defaultUpperLimit) + modifier];

	state[key] = goods;

	return state;
}

function generate() {

	const generators = [
		(state) => selectFromTable('Population', data.populationTable, state),
		(state) => selectFromTable('Government', data.governmentTable, state),
		(state) => selectOne('Authority attitude', data.rulingAttitude, state),
		(state) => selectOne('Environment', data.environment, state),
		(state) => selectFromTable('Building', data.buildingTable, state),
		(state) => selectOne('Sights', data.sights, state),
		(state) => selectOne('Sounds', data.sounds, state),
		(state) => selectOneWithModifier('Speciality goods', data.specialityGoods, state),
		(state) => selectOne('Smells', data.smells, state),
		(state) => selectOne('Threat', data.threats, state),
	];

	return Array.reduce(generators,(acc, f) => f(acc), {})
}

const { Component, h, render } = window.preact;
class App extends Component {

	renderDetails(state) {
		//console.log(state);

		const townDetails = this.displayOrder.map((key) => { return [key, state[key]]});

		function renderEntry(entry) {
			const [key, value] = entry;
			return [h('dt', null, key), h('dd', null, value)];
		}

		return (
			h('dl', null, townDetails.map(renderEntry))
		);
	}

	render(props, state) {
		const component = this;
		//console.log(state);

		return (
			h('div', {id: 'app'},
				component.renderDetails(state),
				h('button', { onClick: (e) => { component.setState(generate()); }}, 'Generate'),
			)
		);
	}

	constructor(props) {
		super(props);

		this.displayOrder = [
			'Population',
			"Government",
			"Authority attitude",
			'Environment',
			"Building",
			"Speciality goods",
			'Sights',
			'Sounds',
			"Smells",
			"Threat"
		];

		this.state=generate();
	}
}

render(h(App), document.body);

}());
