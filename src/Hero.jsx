import React from 'react';
import hero from './assets/hero_img.jpg'

const Hero = ({setPage}) => {
    return (
        <section className='hero-section'>
            <div className='container mx-auto my-10 flex flex-col-reverse gap-8 p-5 md:flex-row md:items-center md:p-10 bg-base-300 rounded-2xl'>
                <div className='md:space-y-10 space-y-8'>
                    <h1 className='text-5xl font-semibold'>Books to freshen up your bookshelf</h1>
                    <button onClick={() => setPage('listed-books')} className='btn btn-accent'>View The List</button>
                </div>

                <div>
                    <img src={hero} alt="Book Hero" className='rounded-2xl' />
                </div>
            </div>
        </section>
    );
};

export default Hero;