import { useEffect, useState } from "react";
import CustomPieChart from "../Charts/CustomPieChart";

const COLORS = ["#5c97f5ff", "#faa42cff", "#FF6900", "#26c46dff"]

function RecentIncomeWithChart({ data, totalIncome }) {
    const [chartData, setChartData] = useState([]);

    const prepareChartData = () => {
        const dataArr = data?.map((item) => ({
            name: item?.source,
            amount: item?.amount,
        }))
        setChartData(dataArr);
    }
    useEffect(() => {
        prepareChartData();
        return () => { };
    }, [data])

    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg font-semibold">Last 60 Days Income</h5>
            </div>

            <CustomPieChart
                data={chartData}
                label={totalIncome}
                totalAmount={`₹${totalIncome}`}
                showTextAnchor
                colors={COLORS}
            />
        </div>
    );
}

export default RecentIncomeWithChart;