import React from 'react';
import { DNA } from 'react-loader-spinner';

const Spinner = () => {
    return (
        <div className='container mx-auto flex items-center justify-center min-h-24'>
            <DNA
                height="100"
                width="100"></DNA>
        </div>
    );
};

export default Spinner;