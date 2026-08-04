import { Component, render } from 'preact';

class App extends Component {
	constructor(props) {
		super(props);

		this.entries = {
			1: {
				name: "The grounds",
				description: `A dark path winds through an overgrown garden to the veranda of a grand house`,
				actions: [
					{
						description: "Walk onto the veranda",
						nextEntry: 2
					}
				]
			},
			2: {
				name: "The veranda",
				description: `Paint peels from the wood of the veranda revealing black rot in the wood beneath.`,
				actions: [
					{
						description: "Enter the overgrown grounds surrounding the house",
						nextEntry: 1
					},
					{
						description: "Enter the house",
						nextEntry: 3
					}
				]
			},
			3: {
				name: "The hall of the house",
				description: "The door closes behind you and you cannot open it again.",
				actions: []
			}
		};

		this.state = {
			adventureName: "The Haunted House",
			currentEntry: this.entries[1],
			parameters: {
				hello: "World",
				food: "potato"
			}
		};
	}

	renderVariables() {
		const { state } = this;

		return (
			<div>
				<h2>Variables</h2>
				<ul>
					{Object.entries(state.parameters).map(([key, value]) => (
						<li>{key}:{value}</li>
					))}
				</ul>
			</div>
		);
	}

	render() {
		const { state } = this;
		const actions = state.currentEntry.actions;

		return (
			<div id="app">
				<h1>{state.adventureName}</h1>
				<h2>{state.currentEntry.name}</h2>
				<p>{state.currentEntry.description}</p>
				{actions.length === 0
					? <p>Your story has ended</p>
					: actions.map((action) => (
						<p>
							<a href="#" onClick={(e) => {
								e.preventDefault();
								this.setState({ currentEntry: this.entries[action.nextEntry] });
							}}>
								{action.description}
							</a>
						</p>
					))
				}
				{this.renderVariables()}
			</div>
		);
	}
}

render(<App />, document.getElementById('app'));
