import React from 'react';

const Footer = () => {
    return (
        <div className='bg-[#000] px-[5%] text-white  py-10'>
            <div className='grid sm:grid-cols-2 lg:grid-cols-5 gap-5 pb-10 border-b border-b-gray-700'>
                <div className=''>
                <h3 className='text-xl font-bold '>CS — Ticket System</h3>
                <p className='text-start text-[#A1A1AA] mt-5 text-sm'>
                    “Our ticketing service ensures fast resolutions, organized tracking, clear communication, and customer satisfaction through efficient, transparent, and reliable support.”
                </p>
            </div>
            <div className='lg:ml-6'>
                <h3 className='font-bold font-xl'>Company</h3>
                <ul className='flex flex-col text-[#A1A1AA] gap-4 mt-5 '>
                    <li>About Us</li>
                    <li>Our Mission</li>
                    <li>Contact Saled</li>
                </ul>
            </div>
            <div className=''>
                <h3 className='font-bold font-xl'>Services</h3>
                <ul className='flex flex-col text-[#A1A1AA] gap-4 mt-5 '>
                    <li>Products & Services</li>
                    <li>Customer Stories</li>
                    <li>Download Apps</li>
                </ul>
            </div>
            <div className=''>
                <h3 className='font-bold font-xl'>Information</h3>
                <ul className='flex flex-col text-[#A1A1AA] gap-4 mt-5 '>
                    <li>Privacy Policy</li>
                    <li>Terms & Conditions</li>
                    <li>Join Us</li>
                </ul>
            </div>
            <div className=''>
                <h3 className='font-bold font-xl'>Social Links</h3>
                <ul className='flex flex-col text-[#A1A1AA] gap-4 mt-5 '>
                    
                    <li><a  className='flex gap-2' href="">
                        <img src={'x.png'} alt="" />
                        @CS — Ticket System
                    </a></li>

                    <li><a  className='flex gap-2' href="">
                        <img src={'link.png'} alt="" />
                        support@cst.com
                    </a></li>
                    <li><a  className='flex gap-2' href="">
                        <img src={'facebook.png'} alt="" />
                        support@cst.com
                    </a></li>
                    <li><a  className='flex gap-2' href="">
                        <img src={'email.png'} alt="" />
                        support@cst.com
                    </a></li>
                </ul>
            </div>
            </div>

            <div>
                <p className='text-center mt-10'>© 2025 CS — Ticket System. All rights reserved.</p>
            </div>
            
        </div>
    );
};

export default Footer;