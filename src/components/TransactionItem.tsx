import React from "react";
import "./TransactionItem.css";

interface TransactionItemProps {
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
  onClick: () => void;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  id,
  type,
  amount,
  transactionName,
  transactionDescription,
  date,
  pending,
  authorizedUser,
  icon,
  imageUrl,
  onClick,
}) => {
  const formatAmount = (amount: number, type: "Payment" | "Credit") => {
    const sign = type === "Payment" ? "+" : "";
    return `${sign}$${Math.abs(amount).toFixed(2)}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 7) {
      return date.toLocaleDateString('en-US', { weekday: 'long' });
    } else {
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <div className="transaction-item" onClick={onClick}>
      <div className="transaction-image-container">
        <img
          src={imageUrl}
          alt={transactionName}
          className="transaction-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
            target.nextElementSibling?.classList.remove("fallback-hidden");
          }}
        />
        <div className="transaction-image-fallback fallback-hidden">
          <i className={`fas fa-${icon}`}></i>
        </div>
      </div>
      <div className="transaction-info">
        <div className="transaction-header">
          <h3 className="transaction-title">{transactionName}</h3>
          <div className="transaction-amount-container">
            <div className="transaction-amount-wrapper">
              <div className="transaction-amount" data-type={type}>
                {formatAmount(amount, type)}
              </div>
            </div>
            <i className="fas fa-chevron-right transaction-arrow"></i>
          </div>
        </div>
        <div className="transaction-details">
          <div className="transaction-description-row">
            <p className="transaction-description">
              {pending && "Pending "}{transactionDescription}
            </p>
            {type !== 'Payment' && (
              <div className="transaction-percentage">
                {Math.floor(Math.random() * 5) + 1}%
              </div>
            )}
          </div>
          <p className="transaction-date">
            {authorizedUser && `${authorizedUser} • `}{formatDate(date)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
