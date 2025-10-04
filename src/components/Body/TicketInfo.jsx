import React, { Suspense, useState } from 'react';
import Data from '../../Data/data.json'
// import SingleTicketData from './SingleTicketData';
import Ticket from './ticket/Ticket';


const TicketInfo = () => {

const [progressCount,setProgressCount] = useState([])

  const handleTicketClick = (ticket) => {
  let exists = false;

  

  for (let i = 0; i < progressCount.length; i++) {
    if (progressCount[i].id === ticket.id) {
      exists = true;
      break;
        }
       }

     if (!exists) {
        setProgressCount([...progressCount, ticket]);
        showToast("In Progress!")
        }
        
    };

    const [count,setCount] = useState(0);


    const handleCompleteBtn = (id,title) =>{
        setCount(newCount =>newCount+1)
        showToast("Completed!")
        console.log(title)
        setProgressCount(specificArray => specificArray.filter(ticket => ticket.id !== id));

        const resolvedTasks = document.getElementById('resolved-tasks');
        const resolvedTask = document.createElement('div');
        const titleText = document.createElement('h3');
        const completedMessage = document.createElement('p');

        titleText.innerText = title;
        titleText.classList.add('text-xl','font-bold' )

        completedMessage.innerText = "Completed!";
        completedMessage.classList.add('text-green-500','text-xl')
        resolvedTask.appendChild(titleText);

        resolvedTask.appendChild(completedMessage);
        resolvedTask.classList.add('bg-gray-100','p-3','rounded-lg', 'mb-5' )

        resolvedTasks.appendChild(resolvedTask);

    }

    const showToast = (message) => {
            const toast = document.createElement("div");
            toast.innerText = message;
            toast.className = `
                fixed top-5 left-1/2 -translate-x-1/2
                bg-gradient-to-r from-yellow-800 to-red-500
                text-white font-bold text-2xl
                px-10 py-2 rounded shadow-lg z-50
                transition-all duration-2000
                `;


            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2000);
        };



    return (
        <>
         <div className='px-[5%] justify-center py-10 flex gap-5 flex-col lg:flex-row bg-[#62738218]'>
            

             <div className='rounded-lg w-full  bg-gradient-to-r from-[#632EE3] to-[#9F62F2] h-50 flex justify-evenly'>
                
                  <div>
                    <img className='w-full h-full' src={'vector1.png'} alt="" />
                    </div>
               

                 <div className='flex items-center flex-1 text-center'>
                    <div className=' text-[#fff] '>
                        <h2 className='text-2xl'>In-Progress</h2>
                         <h1 className='text-5xl font-semibold mt-2'>{progressCount.length}</h1>
                    </div>
                 </div>
                
               
                 <img className='transform -scale-x-100' src={'vector1.png'} alt="" />
               
            </div>



            <div className='rounded-lg w-full bg-gradient-to-r from-[#54CF68] to-[#00827A] h-50 flex justify-evenly '>
                <div>
                    <img className='h-full w-full' src={'vector1.png'} alt="" />
                </div>

                 <div className='flex items-center flex-1 text-center'>
                    <div className=' text-[#fff] '>
                        <h2 className='text-2xl'>Resolved</h2>
                         <h1 className='text-5xl font-semibold mt-2'>{count}</h1>
                    </div>
                 </div>
                
               <div>
                 <img className='transform -scale-x-100 h-full w-full' src={'vector1.png'} alt="" />
               </div>
            </div>
        </div>
        <div className='px-[5%] bg-[#62738218] pb-10'>
            <div className='flex gap-5 flex-col-reverse md:flex-row'>



                <div className=''>
                    <h1 className='font-semibold text-2xl text-[#34485A] mb-3'>Customer Tickets</h1>


                <div className='grid xl:grid-cols-2 gap-4'>
                    <Suspense  fallback={<p>data is loading</p>}>
                {
                    Data.map((ticket)=>(
                       <Ticket key={ticket.id} ticket={ticket} handleTicketClick={handleTicketClick} ></Ticket>
                    ))
                }
                </Suspense>
                </div>
                </div>



                <div className='min-h-100 md:w-4/12'>
                    <div className='bg-[#fff] p-3 rounded-lg'>
                        <h1 className='font-semibold text-2xl text-[#34485A]'>Task Status</h1>
                        <p className={`text-[#627382] 
                        ${progressCount.length > 0 ? "hidden" : "block"}
                        `} >Select a ticket to add to Task Status</p>


{/* Edit here */}
                           <div>
                             {progressCount.length > 0 ? (
                                progressCount.map((ticket) => 
                                
                                
                                <div  
                                key={ticket.id} 
                                className='bg-[#62738218] p-2 mb-5 rounded-sm'
                                >
                                    <h3 className='text-xl font-bold'> {ticket.title}</h3>
                                    <button 
                                    className='w-full font-bold text-lg bg-green-500 p-2 rounded-lg mt-2' 
                                    onClick={()=>handleCompleteBtn(ticket.id, ticket.title)}>
                                        Complete
                                    </button>
                                </div>)



                            ) : (
                                <p></p>
                            )}
                       
                           </div>
                        
                    </div>




                            

                    <div className='bg-[#fff] p-3 rounded-lg mt-5'>
                        <h1 className='font-semibold text-2xl text-[#34485A]'>Resolved Task</h1>
                        <p className='text-[#627382] '>No resolved tasks yet.</p>
                        <div id='resolved-tasks'>
                            
                        </div>
                        
                    </div>
                </div>
            </div>
            
            
             
        </div>
        </>
    );
};

export default TicketInfo;