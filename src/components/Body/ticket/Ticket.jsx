import React from 'react';

            const Ticket = ({ticket,handleTicketClick}) => {


            

    return (
        <div
        onClick={()=>handleTicketClick(ticket)} className=' bg-[#fff] rounded-lg p-5'>
            <div className='flex justify-between'>
                <h3 className='text-xl'>{ticket.title} </h3>
                <button className={`flex gap-2 items-center px-3 py-1 rounded-full ${ticket.status === "Open"?"bg-[#B9F8CF]":"bg-[#F8F3B9]"}`}>
                    <div className={`h-5 w-5 rounded-full 
                    ${ticket.status === "Open"? "bg-[#0B5E06]":"bg-[#9C7700]"}` }>

                    </div>
                    {ticket.status} 
                </button>
            </div>
            <p className='text-[#627382]'>{ticket.description}</p>
            <div className='flex justify-between mt-3 md:items-center flex-col sm:flex-row'>
                <div className='flex gap-4 items-center'>
                    <p className='text-[#627382]'>#{ticket.id} </p>
                    <h4 className={`${ticket.priority==="HIGH PRIORITY"?"text-[#F83044]":ticket.priority==="MEDIUM PRIORITY"?"text-[#FEBB0C]":"text-[#02A53B]"}`}>{ticket.priority}</h4>
                </div>
                <div className='flex gap-4 items-center'>
                    <p className='text-[#627382]'>{ticket.customer}</p>
                    <p className='text-[#627382] flex items-center gap-1'>
                        <img width={30} src={'date.png'} alt="" />{ticket.createdAt}</p>
                </div>

            </div>
            
        </div>
    );
};

export default Ticket;