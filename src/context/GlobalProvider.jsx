import { createContext, useState } from "react";

export const GlobalContext = createContext(null);

function countTransactionsTotal(transactions) {
  return transactions.reduce(
    (total, transaction) => (total += parseFloat(transaction.amount)),
    0,
  );
}

export default function GlobalProvider({ children }) {
  const [allTransactions, setAllTransactions] = useState([]);

  const incomeTransactions = allTransactions.filter((t) => t.type === "income");
  const expenseTransactions = allTransactions.filter(
    (t) => t.type === "expense",
  );

  const totalIncome = countTransactionsTotal(incomeTransactions);
  const totalExpense = countTransactionsTotal(expenseTransactions);

  function handleFormSubmit(currentFormData) {
    if (!currentFormData.description || !currentFormData.amount) return;

    setAllTransactions([
      ...allTransactions,
      { ...currentFormData, id: Date.now() },
    ]);
  }

  return (
    <GlobalContext.Provider
      value={{
        allTransactions,
        handleFormSubmit,
        incomeTransactions,
        expenseTransactions,
        totalIncome,
        totalExpense,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
