import { AuthController } from './controllers/AuthController-v6.js';
const authController = new AuthController();
authController.start();
window.daylightShowAuth = mode => authController.view.showAuth(mode || 'signup');

