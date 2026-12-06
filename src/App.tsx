import { useState , useEffect } from 'react'
import type { Transaction , TransactionType , Category } from './type'
import { GetStorageData , SetStorageData } from './Utils/Storage'
import './App.css'

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>(
    GetStorageData<Transaction[]>('transaction', [])
  ))
 const [Amount , SetAmount] = useState<number | ''>('')
 const [Title, setTitle] = useState<string>('')
 const [Type, setType] = useState<TransactionType>('Expense ')
 const [Category, setCategory] = useState<Category>('Food')
 const [filter, setFilter] = useState<'ALL' |TransactionType >('ALL')
 
useEffect(() =>{
SetStorageData('Transactions' , transactions)
}, [transactions])

const handleSubmit = (e:React.SubmitEvent<HTMLFormElement>) =>{
e.preventDefault();
if (!Title || !Amount) return;
  
const NewTransaction:Transaction = {
  id:crypto.randomUUID(),
  Title,
  Amount:Number(Amount),
  Type,
  Category,
  date:new Date().toLocaleDateString()
}
setTransactions([NewTransaction , ...transactions])
setTitle('')
SetAmount('')
} 

const DeleteTransactions = (id:string):void =>{
  setTransactions(transactions.filter((item) => item.id !==id))
}
const income =  transactions
.filter((t) => t.Type === 'income')
.reduce((acc ,t) => acc + Number(t.Amount|| 0) ,0)

const Expense  = transactions
.filter((t) => t.Type === 'Expense ' )
.reduce((acc , t) => acc + Number(t.Amount ||0), 0  )

const Balanced =  income - Expense 

const FilteredTransactions = transactions.filter((t) => {
  if (filter === 'ALL') return true;

  return t.Type === filter
    
  
})
  return (
  <div className="min-h-screen bg-slate-900 text-slate-100 py-10 px-4 font-sans flex justify-center items-start">
    <div className="max-w-4xl w-full space-y-6">
      
      <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700">
        <h1 className="text-2xl font-bold text-center mb-6 text-slate-100 flex items-center justify-center gap-2">
          <span className="text-3xl"></span> TypeScript Expense Tracker
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         
          <div className="bg-slate-900/80 rounded-xl p-4 text-center border border-slate-700/60 shadow-inner">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Total Balance</p>
            <p className="text-2xl font-bold text-indigo-400 mt-1">${Balanced.toFixed(2)}</p>
          </div>

         
          <div className="bg-slate-900/80 rounded-xl p-4 text-center border border-emerald-900/40 shadow-inner">
            <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">Total Income</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">${income.toFixed(2)}</p>
          </div>

        
          <div className="bg-slate-900/80 rounded-xl p-4 text-center border border-rose-900/40 shadow-inner">
            <p className="text-xs uppercase tracking-wider text-rose-400 font-semibold">Total Expense</p>
            <p className="text-2xl font-bold text-rose-400 mt-1">${Expense.toFixed(2)}</p>
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-200">
            <span></span> Add New Transaction
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Title</label>
              <input 
                type="text" 
                value={Title}
                onChange={(e:React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                placeholder="e.g. Freelance Client" 
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

           
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Amount ($)</label>
              <input 
                type="number" 
                step="0.01"
                value={Amount}
                onChange={(e:React.ChangeEvent<HTMLInputElement>) => SetAmount(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="1500" 
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              />
            </div>

            
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Type</label>
              <div className="flex gap-6 mt-1">
                <label className="flex items-center gap-2 text-sm cursor-pointer text-slate-300">
                  <input 
                    type="radio" 
                    name="type" 
                    value="income" 
                    checked={Type === 'income'}
                    onChange={() => setType('income')}
                    className="accent-indigo-500"
                  />
                  <span>Income</span>
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer text-slate-300">
                  <input 
                    type="radio" 
                    name="type" 
                    value="Expense " 
                    checked={Type === 'Expense '}
                    onChange={() => setType('Expense ')}
                    className="accent-indigo-500"
                  />
                  <span>Expense</span>
                </label>
              </div>
            </div>

            
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Category</label>
              <select 
                value={Category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition cursor-pointer"
              >
                <option value="Food">Food</option>
                <option value="Bills">Bills</option>
                <option value="Salary">Salary</option>
                <option value="Freelance">Freelance</option>
                <option value="Shopping">Shopping</option>
                <option value="Other">Other</option>
              </select>
            </div>

           
            <button 
              type="submit" 
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 rounded-lg transition duration-200 mt-2 shadow-lg shadow-indigo-600/30"
            >
              Add Transaction
            </button>
          </form>
        </div>

        
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-200">
                <span></span> Transaction History
              </h2>
              
             
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value as 'ALL' | TransactionType)}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">Filter: All</option>
                <option value="income">Income</option>
                <option value="Expense ">Expense</option>
              </select>
            </div>

           
            <ul className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {FilteredTransactions.length === 0 ? (
                <li className="text-slate-500 text-center py-6 text-sm">No transactions found.</li>
              ) : (
                FilteredTransactions.map((item) => {
                  const isIncome = item.Type === 'income';
                  return (
                    <li 
                      key={item.id}
                      className="bg-slate-900/60 p-3 rounded-xl border border-slate-700/50 flex items-center justify-between text-sm hover:border-slate-600 transition"
                    >
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2 font-medium text-slate-200">
                          <span>{isIncome ? '🟢' : '🔴'}</span>
                          <span>{item.Title}</span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-2">
                          <span>{item.Category}</span>
                          <span>•</span>
                          <span>{item.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`font-bold ${isIncome ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isIncome ? '+' : '-'}${Number(item.Amount).toFixed(2)}
                        </span>
                        <button 
                          onClick={() => DeleteTransactions(item.id)}
                          className="text-slate-500 hover:text-rose-400 transition p-1"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        </div>

      </div>
    </div>
  </div>
)
}

export default App
