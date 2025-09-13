import React from 'react';
import Card from './Card';
import { useState } from 'react';
 const Cards = (props) => {
  let courses = props.courses;
  let category = props.category;
  const [likedCourses,setLikedCourses] = useState([]);

  console.log("printing data");
  console.log(courses);

  function getCourses(){
    // Return empty array if courses is null or undefined
    if (!courses) {
      return [];
    }
    
    if(category === "All"){
    let allCourses = [];
    Object.values(courses).forEach(array =>{
      array.forEach(courseData => {
        allCourses.push(courseData);
      })
    })
    return allCourses;
    } else{
      return courses[category] || [];
    }

  }

  const coursesToDisplay = getCourses();

  return (
    <div className='flex flex-wrap justify-center gap-4 mb-4'>
      {
        coursesToDisplay.length > 0 ? (
          coursesToDisplay.map((course) => {
            return <Card key={course.id} course={course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>
          })
        ) : (
          <div className="text-center text-white text-xl font-semibold mt-8">
            <p>No Data Found</p>
            <p className="text-sm text-gray-400 mt-2">
              {category === "All" ? "No courses available" : `No courses found in ${category} category`}
            </p>
          </div>
        )
      }
    </div>
  )
}

export default Cards;
