const CommentBox = ({ commments }: any) => {
  console.log(commments);
  return (
    <>
      {commments.map((item: any, index: number) => {
        console.log(item.username, item, index);
        return (
          <div className="pl-10 border-l-2 border-black">
            <div className="flex">
              <div>
                <img
                  className="w-16 p-2 rounded-full"
                  src="https://www.redditstatic.com/avatars/defaults/v2/avatar_default_1.png"
                  alt="user"
                />
              </div>
              <div className="font-bold px-2 py-4">{item.username}</div>
              <div className="px-2">{item.comment}</div>
            </div>
            {item.replies && <CommentBox commments={item.replies} />}
          </div>
        );
      })}
    </>
  );
};

export default CommentBox;
