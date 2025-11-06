import moment from "moment";

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

export const addThousandSeparators = (num) => {
    if (num == null || isNaN(num)) return "";

    const [integerPart, fractionalPart] = num.toString().split(".");
    const lastThree = integerPart.slice(-3);
    const otherNumbers = integerPart.slice(0, -3);
    const formattedInteger =
        otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") +
        (otherNumbers ? "," : "") +
        lastThree;

    return fractionalPart ? `${formattedInteger}.${fractionalPart}` : formattedInteger;
};



export const prepareBarChartData = (data = []) => {
    // Filter data from the last 60 days
    const last60Days = data.filter((item) =>
        moment(item.date).isAfter(moment().subtract(60, "days"))
    );

    // Sort the filtered data by date
    const sortedData = [...last60Days].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Map it to chart-friendly format
    const chartData = sortedData.map((item) => ({
        month: moment(item?.date).format("Do MMM"), // required for XAxis
        amount: item?.amount,
        category: item?.category,
    }));

    return chartData;
};


export const prepareIncomebarChartData = (data = []) => {
    const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    const charData = sortedData.map((item) => ({
        month: moment(item?.date).format("Do MMM"),
        amount: item?.amount,
        source: item?.source,
    }))
    return charData;
}

export const prepareExpenseLineChartData = (data = []) => {
    const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    const charData = sortedData.map((item) => ({
        month: moment(item?.date).format("Do MMM"),
        amount: item?.amount,
        category: item?.category,
    }));

    return charData;
}