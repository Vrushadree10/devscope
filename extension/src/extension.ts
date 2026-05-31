import * as vscode from 'vscode';
import { showPanel } from './sidebarPanel';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('devscope.investigate', async () => {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
      vscode.window.showErrorMessage('No file is currently open. Please open a file to investigate.');
      return;
    }

    const filePath = editor.document.uri.fsPath;
    
    try {
      await showPanel(context, filePath);
    } catch (error) {
      vscode.window.showErrorMessage(`Failed to investigate file: ${error}`);
    }
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}

// Made with Bob
