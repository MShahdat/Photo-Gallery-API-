import React from 'react';
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router';


const Nav = () => {
    return (
        <div className='bg-blue-950 text-white sticky top-0 z-50'>
            <div className=' max-w-7xl mx-auto flex items-center justify-between py-3'>
                <Link to={'/'} className='text-2xl font-bold '>Art Gallery</Link>
                <form className=''>
                    <input type='text' placeholder='Search author...' className='px-4 py-2.5 border w-96 outline-none font-medium bg-white/90 hidden md:block text-black rounded-lg'></input>
                </form>
                <div className='flex gap-4'>
                    <Link to={'/'} className='text-lg '>Home</Link>
                    <Link to={'/'} className='text-lg '>Gallery</Link>
                    <Link to={'/author'} className='text-lg '>Author</Link>  
                </div>
            </div>
            
        </div>
    );
};

export default Nav;