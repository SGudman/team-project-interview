import { renderApp } from './ui/renderApp';

const app = document.querySelector<HTMLElement>('#app');

if (app) {
  renderApp(app);
}
