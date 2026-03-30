import { useState, useEffect } from 'react';

const ExpenseForm = ({ onAdd, onUpdate, editingExpense, setEditingExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('som');
  const [category, setCategory] = useState('Ovqat');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (editingExpense) {
      setDescription(editingExpense.description);
      setAmount(editingExpense.amount);
      setQuantity(editingExpense.quantity || '');
      setUnit(editingExpense.unit || 'som');
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const expense = {
      id: editingExpense ? editingExpense.id : Date.now(),
      description,
      amount: parseFloat(amount),
      quantity: quantity ? parseFloat(quantity) : null,
      unit,
      category,
      date,
    };
    if (editingExpense) {
      onUpdate(expense);
    } else {
      onAdd(expense);
    }
    resetForm();
  };

  const resetForm = () => {
    setDescription('');
    setAmount('');
    setQuantity('');
    setUnit('som');
    setCategory('Ovqat');
    setDate(new Date().toISOString().split('T')[0]);
    setEditingExpense(null);
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <input
        type="text"
        placeholder="Tavsif"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Miqdor (narx)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Miqdor (son/kg)"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <select value={unit} onChange={(e) => setUnit(e.target.value)}>
        <option value="som">som</option>
        <option value="kg">kg</option>
        <option value="litr">litr</option>
        <option value="dona">dona</option>
        <option value="boshqa">boshqa</option>
      </select>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Ovqat">Ovqat</option>
        <option value="Transport">Transport</option>
        <option value="Ko'ngil ochish">Ko'ngil ochish</option>
        <option value="Boshqa">Boshqa</option>
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <button type="submit">{editingExpense ? 'Yangilash' : 'Qoshish'}</button>
      {editingExpense && <button type="button" onClick={resetForm}>Bekor qilish</button>}
    </form>
  );
};

export default ExpenseForm;