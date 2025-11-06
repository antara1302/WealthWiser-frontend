import CustomPieChart from "../Charts/CustomPieChart";
const COLOURS = ['#5c87f5ff', '#FA2C37', '#ffbf00ff'];
function FinanceOverview({ totalBalance, totalIncome, totalExpense }) {
    const balanceData = [
        { name: "Total Balance", amount: totalBalance },
        { name: "Total Income", amount: totalIncome },
        { name: "Total Expense", amount: totalExpense },
    ]
    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg font-semibold">Finance Overview</h5>
            </div>

            <CustomPieChart
                data={balanceData}
                label="Total Balance"
                totalAmount={`₹${totalBalance}`}
                colors={COLOURS}
                showTextAnchor />

        </div>

    );
}

export default FinanceOverview;