import * as vscode from 'vscode';
import { QuoteProvider } from './quoteProvider';

let quoteProvider: QuoteProvider;
let statusBarItem: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {
    quoteProvider = new QuoteProvider();
    
    statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = '$(quote) Quotes';
    statusBarItem.command = 'random-quotee.showQuote';
    statusBarItem.show();

    const showQuoteCommand = vscode.commands.registerCommand('random-quotee.showQuote', () => {
        const config = vscode.workspace.getConfiguration('randomQuotee');
        const categories = config.get<string[]>('categories') || [];
        const quote = quoteProvider.getRandomQuote(categories.length > 0 ? categories : undefined);
        
        const message = `💬 ${quote.text}\n— ${quote.author}${quote.year ? ` (${quote.year})` : ''}`;
        vscode.window.showInformationMessage(message);
        
        statusBarItem.text = `$(quote) ${quote.author}`;
    });

    const showStatsCommand = vscode.commands.registerCommand('random-quotee.showStats', () => {
        const total = quoteProvider.getQuoteCount();
        const categories = quoteProvider.getAllCategories();
        const message = `📊 Цитат: ${total} | Категорий: ${categories.length}`;
        vscode.window.showInformationMessage(message);
    });

    context.subscriptions.push(showQuoteCommand, showStatsCommand, statusBarItem);

    const config = vscode.workspace.getConfiguration('randomQuotee');
    if (config.get('autoShowOnStartup')) {
        setTimeout(() => vscode.commands.executeCommand('random-quotee.showQuote'), 1000);
    }
}

export function deactivate() {}