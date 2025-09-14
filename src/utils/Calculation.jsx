import Data from '../assets/Data.json'

// KPI CARD
function kpiCard(){
    let totalRevenue=0;
    let totalTarget=0;
    let targetAchievement;
    Data.forEach((data)=>{
        totalRevenue+=data.revenue
        totalTarget+=data.target
    })
    targetAchievement=((totalRevenue/totalTarget)*100).toFixed(2)
    return ({totalRevenue, totalTarget, targetAchievement})
}

// LINE CHART
function salesVsTarget() {
    const Month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const monthlyTotals = new Map()

    Data.forEach((data) => {
        const date = new Date(data.date)
        const monthName = Month[date.getMonth()]
        const year = date.getFullYear()
        const key = `${monthName} ${year}`

        if (monthlyTotals.has(key)) {
            const existing = monthlyTotals.get(key)
            existing.revenue += data.revenue
            existing.target += data.target
        } else {
            monthlyTotals.set(key, {
                month: key,
                revenue: data.revenue,
                target: data.target
            })
        }
    })
    const finalData = Array.from(monthlyTotals.values())
    return finalData
}

//PIE CHART
function productSharePercentage() {
    const productShareMap = new Map();
    Data.forEach((data) => {
        if (productShareMap.has(data.product)) {
            const existing = productShareMap.get(data.product);
            existing.revenue += data.revenue;
        } else {
            productShareMap.set(data.product, {
                product: data.product,
                revenue: data.revenue,
            });
        }
    });

    const productShare = Array.from(productShareMap.values());
    return productShare
}

// TABLE 1
function Top5Customers() {
    const TopCustomers = new Map();
    var index = 0;
    Data.forEach((data) => {
        if (TopCustomers.has(data.client)) {
            const existing = TopCustomers.get(data.client)
            existing.units += data.unitsSold
            existing.revenue += data.revenue
        } else {
            TopCustomers.set(data.client, {
                customer: data.client,
                units: data.unitsSold,
                revenue: data.revenue,
            })
            index++;
        }
    })
    const customersData = Array.from(TopCustomers.values())
    customersData.sort((a, b) => b.units - a.units)
    const columnName = ["Sr. No.", "Customer Name", "Units Bought", "Total Price"]

    return { customersData, columnName }
}

// TABLE 2
function Top5Products() {
    const TopProducts = new Map();
    var index = 0;
    Data.forEach((data) => {
        if (TopProducts.has(data.product)) {
            const existing = TopProducts.get(data.product)
            existing.units += data.unitsSold
            existing.revenue += data.revenue
        } else {
            TopProducts.set(data.product, {
                product: data.product,
                units: data.unitsSold,
                revenue: data.revenue,
            })
            index++;
        }
    })
    const productsData = Array.from(TopProducts.values())
    productsData.sort((a, b) => b.units - a.units)
    const productsColumnName = ["Sr. No.", "Product Name", "Units Sold", "Revenue Generated"]

    return { productsData, productsColumnName }
}

export {
    kpiCard,
    productSharePercentage,
    salesVsTarget,
    Top5Customers,
    Top5Products
}