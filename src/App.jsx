import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import First from './First'
import Second from './Second'
import Third from './Third'

function App() {
  let uname1 = "Sandhya Bonigeni"
  let url1 = "https://www.eurokidsindia.com/blog/wp-content/uploads/2024/10/Top10_Essential_Trait_GoodStudent.jpg-870x437.jpg"
  let uname2 = "Shashi Bonigeni"
  let url2 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4t4wpNJz5QqX4gYKd5GhOOWc2yOYpCcE0bw&s"


  return (
    <>
    
    <Second username= {uname1} userimgurl={url1}></Second>
    <Second username= {uname2} userimgurl={url2}></Second>
    
    </>
  );
}

export default App
