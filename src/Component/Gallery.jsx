import axios from 'axios';
import React, { useEffect, useState } from 'react';
import ReactPaginate from 'react-paginate';


const Gallery = () => {

    const [data, setData] = useState([]);
    const [idx, setIdx] = useState(1);
    const [loading, setLoading] = useState(true);

    let count = 15;
    let totalPage = 67;

    const dataHandle = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`https://picsum.photos/v2/list?page=${idx}&limit=${count}`);
            console.log(response.data)
            setData(response.data);
            setLoading(false)
            // console.log('lenght of data', data.length)
            // console.log('no of card ', count)
        } catch (err) {
            console.error(err);
            setData([])
        }
    }
    useEffect(function () {
        dataHandle()
    }, [idx])

    const handleClick = (data) => {
        console.log(data.selected + 1)
        setIdx(data.selected + 1)
    }

    return (
        <div className='bg-white'>
            <div className='max-w-7xl mx-auto px-4 lg:px-0 mt-8'>
                {loading ? (
                    <div>
                        <h3 className='mt-3 h-4 w-3/4 bg-gray-200 rounded animate-pulse mx-auto'></h3>
                        <h2 className='border-2 border-gray-100 mt-4 mb-6'></h2>
                        <div className='columns-1 sm:columns-2 lg:columns-3 gap-6'>
                            {
                                    Array.from({length:9}).map((_, i) => (
                                    <div key={i} className='break-inside-avoid mx-auto mb-4'>
                                        <div className='rounded w-full h-64 sm:h-72 lg:h-64 bg-gray-200 animate-pulse' />
                                        <div className='mt-3 h-4 w-3/4 bg-gray-200 rounded animate-pulse mx-auto' />
                                    </div>
                                ))
                            }
                        </div>
                        <h3 className='mt-3 h-6 w-2/4 bg-gray-200 rounded animate-pulse mx-auto'></h3>
                    </div>
                    // shimmer placeholders while loading
                ) : (
                    <div>
                        <h3 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-750'>Our Photo Gallery</h3>
                        <h2 className='border-2 border-gray-200 mt-4 mb-6'></h2>

                        <div className='columns-1 sm:columns-2 lg:columns-3 gap-4'>
                            {
                                data.map((item, index) => {
                                    return (
                                        <a key={index} href={item.url} target='_blank' rel="noreferrer">
                                            <div className='break-inside-avoid mx-auto mb-3'>
                                                <img className='rounded' src={item.download_url} alt={item.author} />
                                                <h3 className='text-md text-center font-semibold'>{item.author}</h3>
                                            </div>
                                        </a>
                                    )
                                })
                            }
                        </div>
                        <div className='mt-15'>
                            <ReactPaginate
                                previousLabel="Pre"
                                nextLabel="Next"
                                breakLabel='..'

                                pageCount={totalPage}
                                marginPagesDisplayed={1}
                                pageRangeDisplayed={2}


                                onPageChange={handleClick}
                                forcePage={idx - 1}

                               containerClassName="pb-10 flex item-center justify-center gap-1 sm:gap-2 lg:gap-2 text-base sm:text-md lg:text-lg font-medium"

                                pageClassName="border px-2 sm:px-3 py-1 rounded"
                                pageLinkClassName="cursor-pointer"

                                previousClassName="border px-2 sm:px-3 py-1 rounded "
                                previousLinkClassName="cursor-pointer"

                                nextClassName="border px-2 sm:px-3 py-1 rounded"
                                nextLinkClassName="cursor-pointer"

                                breakClassName="px-3 py-1"
                                breakLinkClassName="cursor-pointer"

                                activeClassName="bg-blue-800 text-white"
                                disabledClassName='opacity-0 cursor-not-allowed'

                            ></ReactPaginate>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Gallery;
