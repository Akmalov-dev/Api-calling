import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const sendMessage = (event)=>{
    event.preventDefault();
    const token = "8765834439:AAGcFaEzLpmhwsnAdAKgW103qUJqvFNed8s";
    const chat_id = 5795108304

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const name = document.getElementById("name").value
    const phone = document.getElementById("phone").value

    const messageContent = `ism : ${name}\ntel : ${phone}`

    axios({
      url : url ,
      method : "POST",
      data : {
       chat_id : chat_id ,
       text: messageContent,
      }
    })
    .then(()=>{
      alert("qabul qilindi");
    }).catch((err)=>{
      alert("Bo'sh maydon anqilandi")
    })


  }

  return (
    <>
      <form onSubmit={sendMessage}>
        <label>FIO</label>
        <input id='name' type="text" placeholder='ism familiya' required/>
        <label>Tel raqam</label>
        <input id='phone' type="text" placeholder='telefon raqam' />

        <button type='submit'>yuborish</button>
      </form>
      
    </>
  )
}

export default App
