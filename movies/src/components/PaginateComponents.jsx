import React from 'react';
import ReactPaginate from 'react-paginate';


const PaginateComponents = ({getPage, pageCount}) => {
    const handlePageClick = (data) => {
        getPage(data.selected + 1);
    };


  return (
    <ReactPaginate
        breakLabel="..."
        nextLabel="التالي >"
        onPageChange={handlePageClick}
        marginPagesDisplayed={2}
        pageRangeDisplayed={2}
        pageCount={pageCount}
        previousLabel="< السابق"
        renderOnZeroPageCount={null}
        containerClassName="pagination justify-content-center  gap-2 p-4" 
        pageLinkClassName="page-link"
        previousLinkClassName="page-link"
        nextLinkClassName="page-link"
        activeLinkClassName="active"
      />
  )
}

export default PaginateComponents