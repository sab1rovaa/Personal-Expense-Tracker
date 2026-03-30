import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const Summary = ({ expenses }) => {
  const somExpenses = expenses.filter(exp => exp.unit === 'som' || exp.unit === 'so\'m');
  const total = somExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryTotals = somExpenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const data = Object.entries(categoryTotals).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="summary">
      <h2>Umumiy xarajatlar (so'm): {total} so'm</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Summary;