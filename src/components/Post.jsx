import React from "react";

const Post = ({ userId, body }) => {
  // console.log(body)
  return (
    <div style={{ border: "1px solid black", margin: "10px" ,padding:10}}>
      <div>userid {userId}</div>
      <div>{body}</div>
    </div>
  );
};

export default Post;
