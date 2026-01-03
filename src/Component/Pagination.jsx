import React from 'react';
import ReactPaginate from 'react-paginate';

const Pagination = () => {

    const handlePageClick = (data) => {
        console.log(data);
    };

    return (
        <div className="py-10">
            <ReactPaginate
                previousLabel={'<<'}
                nextLabel={'>>'}
                breakLabel={'...'}

                pageCount={50}
                marginPagesDisplayed={1}      // 🔥 Reduced for mobile
                pageRangeDisplayed={2}        // 🔥 Reduced for mobile

                onPageChange={handlePageClick}

                // ------- Responsive Styling -------
                containerClassName="
                    flex items-center justify-center 
                    gap-1 text-base            /* mobile */
                    sm:gap-2 sm:text-lg        /* tablet */
                    lg:gap-3 lg:text-xl        /* desktop */
                "

                pageClassName="
                    border rounded
                    px-2 py-1                 /* mobile */
                    sm:px-3 sm:py-1           /* tablet */
                    lg:px-3 lg:py-1           /* desktop */
                "
                pageLinkClassName="cursor-pointer"

                previousClassName="
                    border rounded 
                    px-2 py-1
                    sm:px-3 sm:py-1
                "
                previousLinkClassName="cursor-pointer"

                nextClassName="
                    border rounded 
                    px-2 py-1
                    sm:px-3 sm:py-1
                "
                nextLinkClassName="cursor-pointer"

                breakClassName="px-2 sm:px-3 py-1"
                breakLinkClassName="cursor-pointer"

                activeClassName="bg-blue-600 text-white"
            />
        </div>
    );
};

export default Pagination;
