import { h, render } from 'preact';
import { effect, signal } from '@preact/signals';
import htm from 'htm';

// Initialize htm with Preact
const html = htm.bind(h);

const appState = signal(JSON.parse(localStorage.getItem('gamebook-state')) || { hp: 0 });

function NumberField(props) {
  return html`
    <label>${props.name}
    <input type="number" min="0" value=${appState.value.hp}
      onInput=${(e) => appState.value = { ...appState.value, hp: Number(e.target.value) }} />
    </label>`;
}

// Create your app
const app = html`<main>
<h1>Hello world</h1>
<${NumberField} name="HP" />
</main>`;

effect(function () {
  console.log('Effect called');
  localStorage.setItem('gamebook-state', JSON.stringify(appState.value));
});

render(app, document.body);
