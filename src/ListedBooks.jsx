import React, { use, useState } from 'react';
import ListCard from './ListCard';

const ListedBooks = ({ booksPromise, setPage, setBookDetails}) => {
    const booksDataRes = use(booksPromise)
    const booksData = booksDataRes.data

    const ratedBooks = [...booksData].sort((a, b) => b.rating - a.rating)
    const pagesBooks = [...booksData].sort((a, b) => a.totalPages - b.totalPages)
    const yearBooks = [...booksData].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing)

    const [selected, setSelected] = useState('all')
    const handleSelected = (target) => {
        if (target === 'all') {
            setSelected('all')
        }
        else if (target === 'rating') {
            setSelected('rating')
        }
        else if (target === 'pages') {
            setSelected('pages')
        }
        else if (target === 'year') {
            setSelected('year')
        }
    }
    return (
        <>
            <div>
                <h1 className='text-center text-3xl bg-base-300 p-10 rounded-xl container mx-auto my-5'>Books</h1>
            </div>

            <div>
                <div>
                    <h1 className='text-xl text-center mb-3'>Sort By</h1>
                    <div className="filter flex items-center justify-center">
                        <input onClick={() => handleSelected('all')} className="btn filter-reset bg-base-300" type="radio" name="metaframeworks" aria-label="All" />
                        <input onClick={() => handleSelected('rating')} className={`btn ${selected === 'rating' ? 'btn-secondary' : 'btn-dash btn-primary'}`} type="radio" name="metaframeworks" aria-label="Rating" />
                        <input onClick={() => handleSelected('pages')} className={`btn ${selected === 'pages' ? 'btn-secondary' : 'btn-dash btn-primary'}`} type="radio" name="metaframeworks" aria-label="Number of pages" />
                        <input onClick={() => handleSelected('year')} className={`btn ${selected === 'year' ? 'btn-secondary' : 'btn-dash btn-primary'}`} type="radio" name="metaframeworks" aria-label="Publisher year" />
                    </div>
                </div>
            </div>

            <div className='container mx-auto gap-4 grid grid-cols-1 my-5'>
                {
                    (selected === 'all' && booksData.map(book => (
                        <ListCard setBookDetails={setBookDetails} setPage={setPage} selected={selected} key={book.bookId} book={book}></ListCard>
                    ))) ||
                    (selected === 'rating' && ratedBooks.map(book => (
                        <ListCard setBookDetails={setBookDetails} setPage={setPage} selected={selected} key={book.bookId} book={book}></ListCard>
                    ))) ||
                    (selected === 'pages' && pagesBooks.map(book => (
                        <ListCard setBookDetails={setBookDetails} setPage={setPage} selected={selected} key={book.bookId} book={book}></ListCard>
                    ))) ||
                    (selected === 'year' && yearBooks.map(book => (
                        <ListCard setBookDetails={setBookDetails} setPage={setPage} selected={selected} key={book.bookId} book={book}></ListCard>
                    )))
                }

            </div>
        </>
    );
};

export default ListedBooks;