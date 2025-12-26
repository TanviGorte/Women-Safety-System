import { Comment } from "react-loader-spinner";
import React from 'react';

const CommentLoader = ({ size = 80, color = "#fff", backgroundColor = "#466ab4" }) => {
  return (
    <Comment
      visible={true}
      height={size}
      width={size}
      ariaLabel="comment-loading"
      wrapperStyle={{}}
      wrapperClass="comment-wrapper"
      color={color}
      backgroundColor={backgroundColor}
    />
  );
};

export default CommentLoader;
