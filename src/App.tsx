import React, { useState } from "react";
import "./App.css";
import TransactionItem from "./components/TransactionItem";
import TransactionDetail from "./components/TransactionDetail";
import transactionsData from "./data/transactions.json";
import { DailyPointsCalculator } from "./utils/dailyPointsCalculator";

function App() {
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [showDetail, setShowDetail] = useState(false);

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction);
    setShowDetail(true);
  };

  const handleBackToList = () => {
    setShowDetail(false);
    setSelectedTransaction(null);
  };

  const transactions = transactionsData.transactions;
  const cardBalance = transactionsData.cardBalance;
  const dailyPoints = DailyPointsCalculator.getFormattedTodaysPoints();
  const paymentStatus = transactionsData.paymentStatus;

  if (showDetail && selectedTransaction) {
    return (
      <TransactionDetail
        transaction={selectedTransaction}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="App">
      <div className="top-section">
        <div className="left-top-menu">
          <div className="square">
            <div>
              <h1 className="text-bold" id="card-balance">
                Card Balance
              </h1>
              <h2 className="text-large" id="card-balance-amount">
                ${cardBalance.current.toFixed(2)}
              </h2>
            </div>
            <h3 className="text-small" id="card-balance-available">
              ${cardBalance.available.toFixed(2)} Available
            </h3>
          </div>
          <div className="square">
            <h1 className="text-medium" id="daily-points">
              Daily Points
            </h1>
            <h2 className="text-bold" id="daily-points-amount">
              {dailyPoints}
            </h2>
          </div>
        </div>
        <div className="right-top-menu">
          <div className="square">
            <div>
              <h1 className="text-medium" id="no-payment-due">
                {paymentStatus.status}
              </h1>
              <h2 className="text-small" id="no-payment-due-text">
                {paymentStatus.message}
              </h2>
            </div>
            <div className="checkmark-circle">
              <div className="checkmark">✓</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bottom-section">
        <h1 className="bottom-menu-item" id="latest-transactions">
          Latest Transactions
        </h1>
        <div className="transactions-list">
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              id={transaction.id}
              type={transaction.type as "Payment" | "Credit"}
              amount={transaction.amount}
              transactionName={transaction.transactionName}
              transactionDescription={transaction.transactionDescription}
              date={transaction.date}
              pending={transaction.pending}
              authorizedUser={transaction.authorizedUser || undefined}
              icon={transaction.icon}
              imageUrl={transaction.imageUrl}
              onClick={() => handleTransactionClick(transaction)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
