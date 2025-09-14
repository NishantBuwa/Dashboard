import React from 'react'
import Data from '../assets/Data.json'
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Sector
} from 'recharts';

const COLORS = [
    '#C201D0', // Indigo
    '#facc15', // Yellow
    '#ec4899', // Pink
];

function Pie_Chart({data}) {
    return (
        <div className="sm:w-[500px] w-[100%] sm:h-[500px] h-[400px] flex flex-col justify-center items-center">
            <h2 className="text-center xl:text-2xl text-lg xl:p-3 font-bold sm:mt-10 mt-2">
                PRODUCT SHARE
            </h2>
            <div className="w-full h-full mt-10  font-custom2">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart outli>
                        <Pie
                            data={data}
                            dataKey="revenue"
                            nameKey="product"
                            cx="50%"
                            cy="50%"
                            outerRadius="80%"
                            label={({ name, percent }) =>
                                `${(percent * 100).toFixed(0)}%`
                            }
                            strokeWidth={2}
                            activeShape={false}
                        >
                            {data.map((_, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip />
                            <Legend
                                layout="horizontal"
                                align="center"
                                verticalAlign="bottom"
                                wrapperStyle={{ fontSize: '13px', marginBottom:"-40px"}}
                                
                            />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default Pie_Chart;