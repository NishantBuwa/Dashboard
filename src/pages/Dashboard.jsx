import React from 'react'
import Kpicard from '../components/kpicard'
import Line_Chart from '../components/Line_Chart'
import Pie_Chart from '../components/Pie_Chart'
import Table from '../components/Table'
import { kpiCard, salesVsTarget, productSharePercentage, Top5Customers, Top5Products } from '../utils/Calculation'

const {customersData, columnName} = Top5Customers()
const {productsData, productsColumnName} = Top5Products()
const salesData=salesVsTarget()
const pieData=productSharePercentage()
const {totalRevenue, targetAchievement} = kpiCard()

const card = 'c1 xl:w-[340px] lg:w-[280px] w-[200px] lg:h-[200px] h-[150px] lg:bg-white bg-slate-300 border border-black rounded-lg'
const h1 = 'xl:text-2xl lg:text-xl text-md xl:p-3 p-2 font-bold'
const p = 'text-center lg:text-2xl text-md lg:mt-5 mt-3 font-bold font-custom2'

function Dashboard() {
    return (
        <div className='font-custom1'>
            <div className="tracking-[5px]">
                <p className='md:text-5xl text-3xl text-white text-center mx-auto pt-10'>DASHBOARD</p>
            </div>
            <div className='lg:h-[350px] h-auto w-full mx-auto lg:py-7 '>
                <div className="h-full w-full grid lg:grid-cols-3 grid-cols-1 place-items-center xl:gap-15 lg:gap-10 gap-5 rounded-3xl lg:mt-0 mt-5">
                    <div className={card}>
                        <h1 className={h1}>TOTAL REVENUE</h1>
                        <p className={p}>Rs. {totalRevenue}</p>
                    </div>
                    <div className={card}>
                        <h1 className={h1}>TARGET ACHIEVEMENT</h1>
                        <p className={p}>{targetAchievement}%</p>
                    </div>
                    <div className={card}>
                        <h1 className={h1}>REVENUE GROWTH</h1>
                        <p className={p} >15%</p>
                    </div>
                </div>
            </div>
            <div className="grid lg:grid-cols-2 grid-cols-1 place-items-center lg:w-[1000px] w-full mx-auto lg:gap-20 pb-20 text-white">
                <Line_Chart data={salesData}></Line_Chart>
                <Pie_Chart data={pieData}></Pie_Chart>
            </div>
            <div className="mt-20 pb-20">
                <Table data={customersData} columnName={columnName}></Table>
                <Table data={productsData} columnName={productsColumnName}></Table>
            </div>
        </div>
    )
}

export default Dashboard
