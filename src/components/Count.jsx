import React from "react";

const Count = ({ userId, count,selectedUser, handleSelectUserId }) => {
  return (
    <div
      style={{ border: "1px solid black", margin: "10px", padding: 10,cursor:'pointer',
      backgroundColor: selectedUser.includes(Number(userId)) ? "green" : "white" }}
      onClick={()=>handleSelectUserId(Number(userId))}
    >
      User-{userId} ({count})
    </div>
  );
};

export default Count;
