
const { showMenu } = require('./menu.js');

// This is the main entry point for the application.
const startApp = () => {
    console.clear();
    console.log("Welcome to [Your App Name]!");
    showMenu();
    console.log("\nGoodbye!");
}

startApp();