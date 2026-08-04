import { Component, render } from 'preact';
import { generate } from './town';

class App extends Component {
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

		this.state = generate();
	}

	renderDetails() {
		const { state } = this;
		const townDetails = this.displayOrder.map((key) => [key, state[key]]);

		return (
			<dl>
				{townDetails.map(([key, value]) => (
					<>
						<dt>{key}</dt>
						<dd>{value}</dd>
					</>
				))}
			</dl>
		);
	}

	render() {
		return (
			<div id="app">
				{this.renderDetails()}
				<button onClick={() => this.setState(generate())}>Generate</button>
			</div>
		);
	}
}

render(<App />, document.getElementById('app'));
