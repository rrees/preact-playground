import { Component, render } from 'preact';
import { setup, handleGuess } from './game';

class App extends Component {
	constructor(props) {
		super(props);
		this.state = setup();
	}

	renderStrapline() {
		const { state } = this;

		if (state.won) {
			return "Congratulations, you won!";
		}

		if (!state.playing && !state.won) {
			return "Sorry, you've lost";
		}

		return `Looking for ${state.targetNumber} in ${state.maxGuessableNumber} with ${state.remainingGuesses} guesses left`;
	}

	renderButtons() {
		const { state } = this;

		if (!state.playing) {
			return <button onClick={() => this.setState(setup())}>Play again</button>;
		}

		return state.guessableNumbers.map((n) => {
			const attributes = {
				onClick: () => this.setState(handleGuess(state, n)),
				disabled: state.guessedNumbers.includes(n)
			};

			return <button {...attributes}>{n.toString()}</button>;
		});
	}

	render() {
		return (
			<div id="app" class="game-panel">
				<h1>Guessing game</h1>
				<p>{this.renderStrapline()}</p>
				{this.renderButtons()}
			</div>
		);
	}
}

render(<App />, document.getElementById('game-panel'));
