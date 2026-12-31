import { setupNavigation } from './navigation.js';
import { setupReveals, setupTilt } from './animations.js';
import { setupMotionToggle } from './motion.js';
import { setupLandscape } from './landscape.js';
import { setupStreaming } from './stream.js';
import { setupCursor } from './cursor.js';
import { setupCalculator } from './calculator.js';

document.getElementById('year').textContent = new Date().getFullYear();
setupNavigation();
setupStreaming();
setupCalculator(document.getElementById('calculator'));
setupMotionToggle();
setupLandscape();
setupCursor();
setupReveals();
setupTilt();
