import { startApps } from './apps.js';
import { startByte } from './byte.js';
import { startDesktop } from './desktop.js';
import { startDupla } from './dupla.js';
import { startMotion } from './motion.js';
import { startScenery } from './scenery.js';
import { startWindows } from './windows.js';

startApps();
startByte();
startDesktop(startScenery());
startDupla();
startMotion();
startWindows();
