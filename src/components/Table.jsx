import React from 'react'

function Table({ data, columnName }) {
    return (
        <div className='h-full w-full'>
            <h2 className="text-center xl:text-2xl text-lg xl:p-3 font-bold text-white mt-20">
                {/* {console.log(data[0].product)} */}
                {data[0].customer ? "TOP 5 CUSTOMERS" : "TOP 5 PRODUCTS"}
            </h2>

            <div className='text-white relative'>
                <table className='table-fixed mx-[auto] xl:w-[1150px] lg:w-[980px] md:w-[700px] sm:w-[580px] w-[320px] min-[401px]:w-[85%] sm:border-separate border-spacing-1 border border-gray-300 mt-10'>
                    <thead>
                        <tr className='bg-gray-200 font-cinzelBlack xL:text-[20px] lg:text-[17px] md:text-[15px] sm:text-[10px] text-[8px]'>
                            {columnName.map((d) => {
                                return (
                                    <th className='px-0 sm:py-2 md:py-1 py:0 border border-gray-300 text-black' key={d}>{d}</th>
                                )
                            })}
                        </tr>
                    </thead>

                    <tbody className="font-custom2 text-center md:text-[15px] sm:text-[12px] text-[8px]">
                        {data.map((item, index) => {
                            if (index > 4) return null; // ✅ Avoid inserting empty string nodes

                            return (
                                <tr key={index} className="sm:hover:bg-white hover:text-black">
                                    <td className="md:px-4 md:py-1 p-1 border border-gray-300">
                                        {index + 1}
                                    </td>
                                    {Object.values(item).map((value, i) => (
                                        <td
                                            className="md:px-4 px-0 md:py-1 py:0 border border-gray-300"
                                            key={i}
                                        >
                                            {value}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>

                </table>
            </div>
        </div>
    )
}

export default Table
