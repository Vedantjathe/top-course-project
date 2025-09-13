import React, { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Filter } from "./components/Filter";
import Cards from "./components/Cards"
import {apiUrl, filterData} from "./data";
import { toast } from "react-toastify";
import Spinner from "./components/Spinner";


const App = () => {
  const [courses,setCourses] = useState(null);
  const [loading,setLoading] = useState(true);
  const [likedCourses, setLikedCourses] = useState([]);
  const [category,setCategory] = useState(filterData[0].title);

  async function fetchdata(){
    setLoading(true);
    try{
      let response = await fetch(apiUrl);

      // Check if the response is ok (status 200-299)
      if (!response.ok) {
        if (response.status === 404) {
          toast.error("API endpoint not found (404)");
        } else if (response.status === 500) {
          toast.error("Server error (500)");
        } else if (response.status === 403) {
          toast.error("Access forbidden (403)");
        } else if (response.status >= 400 && response.status < 500) {
          toast.error(`Client error (${response.status})`);
        } else if (response.status >= 500) {
          toast.error(`Server error (${response.status})`);
        } else {
          toast.error(`HTTP Error: ${response.status}`);
        }
        setCourses(null); // Set courses to null on error
        return;
      }

      let output = await response.json();
      
      // Check if the response has the expected structure
      if (output && output.data) {
        setCourses(output.data);
      } else {
        toast.error("Invalid data format received");
        setCourses(null);
      }

    } catch(error){
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        toast.error("Network connection failed");
      } else if (error.name === 'SyntaxError') {
        toast.error("Invalid JSON response");
      } else {
        toast.error(`Network problem: ${error.message}`);
      }
      setCourses(null); // Set courses to null on error
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchdata();
  },[]);

  return (
    <div>
      <div>
        <Navbar/>
      </div>

      <div className="bg-bgDark2">
            <div>
        <Filter filterData={filterData} category={category} setCategory={setCategory}/>
      </div>
      <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
      {
        loading ? (<Spinner/>) : (<Cards courses ={courses} category={category} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>)
      }
      </div>
      </div>


    </div>
  );
};

export default App;
