const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  return (
    <div className="expense-list">
      <h2>Xarajatlar ro'yxati</h2>
      {expenses.length === 0 ? (
        <p>Xarajatlar yo'q.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              <div>
                <strong>{expense.description}</strong> - {expense.amount} {expense.unit}
                {expense.quantity && ` (${expense.quantity})`}
                - {expense.category} - {expense.date}
              </div>
              <button onClick={() => onEdit(expense)}>Tahrirlash</button>
              <button onClick={() => onDelete(expense.id)}>O'chirish</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;