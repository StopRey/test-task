import React from "react";
import "./TransactionDetail.css";

interface TransactionDetailProps {
  transaction: {
    id: string;
    type: "Payment" | "Credit";
    amount: number;
    transactionName: string;
    transactionDescription: string;
    date: string;
    pending: boolean;
    authorizedUser?: string;
    icon: string;
    imageUrl: string;
    cardType: string;
    status: "Pending" | "Completed";
  };
  onBack: () => void;
}

const TransactionDetail: React.FC<TransactionDetailProps> = ({
  transaction,
  onBack,
}) => {
  const formatAmount = (amount: number, type: "Payment" | "Credit") => {
    const sign = type === "Payment" ? "+" : "";
    return `${sign}$${Math.abs(amount).toFixed(2)}`;
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = String(date.getFullYear()).slice(-2);
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${day}/${month}/${year}, ${hours}:${minutes}`;
  };

  return (
    <div className="transaction-detail-page">
      <button className="back-button" onClick={onBack}>
        <i className="fas fa-chevron-left transaction-arrow"></i>
      </button>

      <div className="main-info">
        <h1 className="amount-value">
          {formatAmount(transaction.amount, transaction.type)}
        </h1>
        <div className="transaction-name">{transaction.transactionName}</div>
        <div className="transaction-date">
          {formatDateTime(transaction.date)}
        </div>
      </div>

      <div className="mini-table-vertical">
        <div className="top-items">
           <div className="table-item-status ">
             <div className="label-black">Status:</div>
             <div className="value-status">{transaction.pending ? "Pending" : "Completed"}</div>
           </div>
          <div className="table-item">
            <div className="value-card">{transaction.cardType}</div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="table-item total-item">
          <div className="label-black">Total</div>
          <div className="value">
            {formatAmount(transaction.amount, transaction.type)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
