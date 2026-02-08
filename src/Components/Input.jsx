import React, { useState } from 'react'
import { Trash2 } from 'lucide-react';

function Input() {

    const [title, SetTitle] = useState('')
    const [detail, SetDetail] = useState('')
    const [task, SetTask] = useState([])

    const SubmitHandler = (e) => {
        e.preventDefault();


        SetTask((prevTask) => 
            [...prevTask,
                {id: Date.now(),title,detail}
            
        ])


    
        SetTitle('');
        SetDetail('')
    }

    const deleteTask = (id) => {
        SetTask((prevTask) =>
        prevTask.filter((item) => item.id !== id)
  );
};





  return (
    <div className='lg:flex gap-5 translate-5'>
        
         <div className='w-1/2'>
              <form action="" onSubmit={(e) => {SubmitHandler(e);console.log("Form Submitted")}}
                 className='bg-white p-5 border-b-black rounded flex-col text-gray-600 text-2xl shadow-xl/30 shadow-gray-600'>

                <p className='font-bold translate-2'>Add a Note</p>

                <div className='flex flex-col mt-3 p-2'>
                <input type="text" placeholder='Title'
                className='mt-3 text-2xl border rounded border-gray-400 border-2 p-1.5'
                value={title}
                onChange={(e) => {
                    SetTitle(e.target.value)
                }}/>

                <textarea name="" placeholder='Take a Note'
                className='mt-3 border rounded border-gray-400 border-2 p-1.5 min-h-50'
                value={detail}
                onChange={(e) => {
                    SetDetail(e.target.value)
                }}>
                </textarea>

                <button type="submit" className='bg-blue-500 rounded active:bg-gray-900 text-white p-1 mt-3'>Add  Note
                </button>
            </div>


       </form>
       
         </div>

       <div className='h-full w-1/2 flex gap-2 flex-wrap '>

       <div className='w-full font-bold text-2xl text-gray-600 sm:mt-3'><p>Your Notes</p></div>
          
        {task.map((elem) => {
            return <div key={elem.id} className='h-full min-h-70 w-55 bg-white p-5 shadow-xl/30 rounded-2xl'>
                      <div className='relative left-40' onClick={()=> {
                        deleteTask(elem.id)
                      }}><Trash2 /></div>
                      <h1 className='font-bold'>{elem.title}</h1>
                      <p className='mt-2'>{elem.detail}</p>
                   </div>
        })}
     
       </div>



    </div>
  )
}

export default Input
