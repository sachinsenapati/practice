import React from "react";

const Pagination = ({
  totalCount,
  postPerPage,
  currentPage,
  setCurrentPage,
  pageSelection,
}) => {
  return (
    <div style={{ display: "flex", margin: 10 }}>
      <div style={{ display: "flex" }}>
        {Array.from(
          { length: Math.round(totalCount / postPerPage) },
          (_, index) => {
            return (
              <div
                style={{
                  border: "1px solid black",
                  margin: "10px",
                  padding: 10,
                  cursor: "pointer",
                  backgroundColor:
                    currentPage === index + 1 ? "green" : "white",
                }}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </div>
            );
          }
        )}
      </div>
      <select
        value={postPerPage}
        onChange={(e) => {
          pageSelection(e.target.value);
        }}
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={30}>30</option>
      </select>
    </div>
  );
};

export default Pagination;
