// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "vscodeextension" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	/**
	 * Registers the 'vscodeextension.helloWorld' command.
	 * When executed, displays an information message to the user.
	 * The returned Disposable is disposed via context.subscriptions by the caller.
	 */
	const disposable = vscode.commands.registerCommand(
		'vscodeextension.helloWorld',
		/**
		 * Command handler for 'vscodeextension.helloWorld'.
		 * Displays a "Hello World" information message.
		 */
		() => {
			// The code you place here will be executed every time your command is executed
			// Display a message box to the user
			vscode.window.showInformationMessage('Hello World from vscodeextension!');
		}
	);

	// Ensure the command is disposed when the extension is deactivated
	context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate(): void {}