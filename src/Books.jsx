import React, { use } from 'react';
import Book from './Book';

const Books = ({booksPromise}) => {
    const booksDataRes = use(booksPromise)
    const booksData = booksDataRes.data
    // console.log(booksData)
    return (
        <div className='container mx-auto'>
            <h1 className='text-3xl text-center mb-10'>Books</h1>

                <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch auto-rows-fr p-5'>
                {
                    booksData.map(book => <Book key={book.bookId} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;