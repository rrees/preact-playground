import { Component, render } from 'preact';

class App extends Component {
	componentDidMount() {
		this.setState({ message: "Hello world!" })
	}

	render() {
		return (
			<div id="app">
				<h1>Preact demo</h1>
				<p>{this.state.message}</p>
			</div>
		);
	}
}

render(<App />, document.getElementById('app'));
