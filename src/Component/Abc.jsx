import axios from 'axios';
import React, { useEffect, useState } from 'react';

import ReactPaginate from 'react-paginate'

const Abc = () => {

    const [data, setData] = useState([]);
    const [index, setIndex] = useState(1);
    const [loading, setLoading] = useState(true)
    const [totalPage, setTotalPage] = useState(33) 

    let count = 30

    const handleData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=${count}`)
            console.log(response.data)
            setData(response.data)
            
        } catch (err) {
            console.log(err)
            setData([])
        } finally {
            setLoading(false)
        }

    }

    // const handleGetData = async (currentPage) => {
    //     const res = await axios.get(`https://picsum.photos/v2/list?page=${currentPage}&limit=${count}`)
    //     console.log('for paginate', res.data)
    //     setData(res.data)
    //     return data
    // }

    useEffect(function () {
        handleData()
    }, [index])

    const handlePageClick = async (data) => {
        let currentPage = data.selected + 1
        // console.log('current page', data.selected + 1)
        setIndex(currentPage)
        // const getPhoto = await handleGetData(currentPage);
        // setData(getPhoto)
    }

    return (
        <div className=' h-screen overflow-auto'>
            <h3 className='fixed bg-white flex items-center justify-center text-4xl font-bold rounded-2xl text-black w-16 h-16'>{index}</h3>

            {
                loading ? (
                    <h2 className='text-6xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>loading....</h2>
                ) : (
                    <div>
                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">   {/* 3 masonry columns */}
                            {
                                data.map((items, index) => (
                                    <a key={index} href={items.url} target='_blank'>
                                        <div className="break-inside-avoid mx-auto mb-4">
                                            <img
                                                className="w-full h-auto object-cover rounded-2xl"
                                                src={items.download_url}
                                                alt=""
                                            />
                                            <h3 className="text-center mt-2">{items.author}</h3>
                                        </div>
                                    </a>
                                ))
                            }
                        </div>

                        {/* <div className=' flex gap-4 font-bold items-center justify-center mt-8 pb-8'>
                            <button
                                style={{ opacity: index == 1 ? 0.5 : 1 }}
                                onClick={() => {
                                    // console.log(index)
                                    if (index > 1) {
                                        setIndex(index - 1)
                                    }
                                }} className='border px-4 rounded-lg py-1 text-lg bg-amber-500 text-black'>Pre</button>
                            <button
                                disabled={data.length < count}
                                style={{ opacity: data.length < count ? 0.5 : 1 }}
                                onClick={() => {

                                    setIndex(index + 1)

                                }} className='border px-4 py-1 text-lg bg-amber-500 rounded-lg text-black'>Next</button>
                        </div> */}
                        <div className='mt-10 pb-10'>
                            <ReactPaginate
                                previousLabel={'Pre'}
                                nextLabel={'Next'}
                                breakLabel={'...'}

                                pageCount={totalPage}
                                marginPagesDisplayed={1}      
                                pageRangeDisplayed={2}        

                                onPageChange={handlePageClick}
                                forcePage={index - 1}

                                containerClassName="pb-10 flex item-center justify-center gap-1 sm:gap-2 lg:gap-3 text-base sm:text-lg lg:text-xl"

                                pageClassName="border px-2 sm:px-3 py-1 rounded"
                                pageLinkClassName="cursor-pointer"

                                previousClassName="border px-2 sm:px-3 py-1 rounded "
                                previousLinkClassName="cursor-pointer"

                                nextClassName="border px-2 sm:px-3 py-1 rounded"
                                nextLinkClassName="cursor-pointer"

                                breakClassName="px-3 py-1"
                                breakLinkClassName="cursor-pointer"

                                activeClassName="bg-blue-600 text-white"
                                disabledClassName='opacity-0 cursor-not-allowed'
                            ></ReactPaginate>
                        </div>
                    </div>

                )
            }

        </div>
    );
};

export default Abc;