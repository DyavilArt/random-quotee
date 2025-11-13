import * as fs from 'fs';
import * as path from 'path';

export interface Quote {
    text: string;
    author: string;
    category: string;
    year?: string;
}

export class QuoteProvider {
    private quotes: Quote[] = [];

    constructor() {
        this.loadQuotes();
    }

    private loadQuotes(): void {
        try {
            const quotesPath = path.join(__dirname, '..', 'resources', 'quotes.json');
            console.log('Loading quotes from:', quotesPath);
            
            const quotesData = fs.readFileSync(quotesPath, 'utf8');
            const parsedData = JSON.parse(quotesData);
            this.quotes = parsedData.quotes || [];
            
            console.log(`Successfully loaded ${this.quotes.length} quotes`);
        } catch (error) {
            console.error('Error loading quotes:', error);
            this.quotes = this.getDefaultQuotes();
        }
    }

    private getDefaultQuotes(): Quote[] {
        return [
            {
                text: "Лучший способ предсказать будущее — создать его.",
                author: "Питер Друкер",
                category: "бизнес",
                year: "1950-е"
            }
        ];
    }

    public getRandomQuote(categories?: string[]): Quote {
        let filteredQuotes = this.quotes;
        
        if (categories && categories.length > 0) {
            filteredQuotes = this.quotes.filter(quote => 
                categories.includes(quote.category)
            );
        }

        if (filteredQuotes.length === 0) {
            return this.getDefaultQuotes()[0];
        }

        const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
        return filteredQuotes[randomIndex];
    }

    public getAllCategories(): string[] {
        const categories = new Set(this.quotes.map(quote => quote.category));
        return Array.from(categories);
    }

    public getAllQuotes(): Quote[] {
        return [...this.quotes];
    }

    public getQuoteCount(): number {
        return this.quotes.length;
    }
}