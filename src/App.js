// import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import './App.css';
// import Home from './Home';
// import About from './About';
// import { HomePageLoader } from './utils/utils';
// import Contact from './Contact';
// import SubmitForm from './SubmitForm';
import Count from "./components/Count";
import { useEffect, useState } from "react";
import Post from "./components/Post";
import Pagination from "./components/Pagination";

// function App() {
//   return (
//     <RouterProvider router={createBrowserRouter([
//       {
//         path: "/",
//         element: <Home />,
//         loader: async () => {
//           return "This is my first loader in react project"
//         },
//         children: [
//           {
//             path: "/about",
//             element: <About />
//           }, {
//             path: "/contact",
//             element: <Contact />
//           }
//         ]
//       },
//       {
//         path: '/submit-form',
//         element: <SubmitForm />,
//         action: async ({ request }) => {
//           const formData = new URLSearchParams(await request.text());
//           const username = formData.get('username');
//           console.log(`Username submitted: ${username}`);
//           return { success: true };
//         },
//       },

//     ])} />
//   );
// }

function App() {
  const [datas, setData] = useState([]);
  const [selectedUser, setSelectedUser] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(10);

  const handlepostPerPage = (page) => {
    setPostPerPage(page);
  };
  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  const countPostByUserId = datas?.reduce((acc, post) => {
    acc[post.userId] = acc[post.userId] ? acc[post.userId] + 1 : 1;
    return acc;
  }, {});

  const handleSelectUserId = (userId) => {
    if (selectedUser.includes(userId)) {
      setSelectedUser(selectedUser.filter((id) => id !== userId));
    } else {
      setSelectedUser([...selectedUser, userId]);
    }
  };

  let filteredData =
    selectedUser.length === 0
      ? datas
      : datas.filter((data) => {
          return selectedUser.includes(data.userId);
        });
const totalCount=filteredData.length;
  const indexOfLastPost = currentPage * postPerPage;
  filteredData = filteredData.slice(indexOfLastPost - postPerPage, indexOfLastPost);
  return (
    <>
      <div style={{ display: "flex", margin: 10 }}>
        {Object.keys(countPostByUserId).map((userId) => {
          return (
            <Count
              key={userId}
              userId={userId}
              count={countPostByUserId[userId]}
              selectedUser={selectedUser}
              handleSelectUserId={handleSelectUserId}
            />
          );
        })}
      </div>

      {filteredData.map((data, index) => {
        return <Post key={index} userId={data.userId} body={data.title} />;
      })}
      <Pagination totalCount={totalCount} postPerPage={postPerPage} currentPage={currentPage} setCurrentPage={setCurrentPage} pageSelection={handlepostPerPage}  />
    </>
  );
}

export default App;
