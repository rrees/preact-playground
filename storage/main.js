import { h, render } from 'https://esm.sh/preact';
import { effect, signal } from 'https://esm.sh/@preact/signals@1.3.0';
import htm from 'https://esm.sh/htm';

// Initialize htm with Preact
const html = htm.bind(h);

function NumberField(props) {
  return html`
    <label>${props.name}
    <input type="number" min=0 value=${props.initialValue}/>
    </label>`;
}

let appState = signal(JSON.parse(localStorage.getItem('gamebook-state')) || {hp: 0});

// Create your app
const app = html`<main>
<h1>Hello world</h1>
<${NumberField} name="HP" initialValue=${appState.value.hp}/>
</main>`;

effect(function () {
  console.log('Effect called');
  localStorage.setItem('gamebook-state', JSON.stringify(appState));
});

render(app, document.body);

document.addEventListener('input', (event) => console.log(event.target));