import React from 'react';

const Navbar = () => {
    return (
        <div className='flex justify-between mx-[5%] items-center my-4'>
            <div>
                <h1 className='font-bold text-2xl'>CS — Ticket System</h1>
            </div>
            <div className='flex gap-4 items-center'>
                <ul className=' gap-6 text-[#000000e6] hidden md:flex'>
                    <li> <a href="">Home</a></li>
                    <li> <a href="">FAQ</a></li>
                    <li> <a href="">Changelog</a></li>
                    <li> <a href="">Blog</a></li>
                    <li> <a href="">Download</a></li>
                    <li> <a href="">Contact</a></li>
                </ul>
                <button className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-[#ffffff] rounded-sm py-2 px-3 text-lg font-semibold' ><span className='mr-3'>+</span> New Ticket</button>
            </div>
        </div>
    );
};

export default Navbar;