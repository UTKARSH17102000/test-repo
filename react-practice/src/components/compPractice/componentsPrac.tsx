import CommentBox from "./commentBoxPractice";

const PracticeComponent = () => {
  const data = [
    {
      username: "testname1",
      comment: "",
      replies: [
        {
          username: "child",
          comment: "",
          replies: [
            {
              username: "child2",
              comment: "",
              replies: [
                {
                  username: "child3",
                  comment: "",
                  replies: [],
                },
              ],
            },
            {
              username: "child2",
              comment: "",
              replies: [],
            },
            {
              username: "child2",
              comment: "",
              replies: [
                {
                  username: "child2",
                  comment: "",
                  replies: [
                    {
                      username: "child2",
                      comment: "",
                      replies: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      username: "testname2",
      comment: "",
      replies: [],
    },
    {
      username: "testname3",
      comment: "",
      replies: [
        {
          username: "child1",
          comment: "",
          replies: [
            {
              username: "child2",
              comment: "",
            },
          ],
        },
      ],
    },
  ];
  console.log(data);
  return (
    <div>
      <CommentBox commments={data} />
    </div>
  );
};

export default PracticeComponent;
