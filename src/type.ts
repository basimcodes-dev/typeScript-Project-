 export type TransactionType =  'income' | 'Expense '


export type Category = 'salary ' | 'bills' | 'Food' | 'freelance' | 'others '

export interface Transaction {
    id:string;
    Title:string;
    Amount:Number;
    date:string;
    Type:TransactionType;
    Category:Category;
}