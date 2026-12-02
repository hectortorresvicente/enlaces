// Punto de entrada. Mantiene independientes datos, UI y acciones.
import { TARJETA } from './enlaces.js';
import { renderLinks } from './links.js';
import { initActions } from './actions.js';

renderLinks(TARJETA);
initActions(TARJETA);
