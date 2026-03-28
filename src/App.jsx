
import './App.css'
// import Hero from './Hero'
import Navbar from './Navbar'
import axios from 'axios'
import Spinner from './Spinner'
import SpinnerListed from './SpinnerListedBooks'
import { Suspense, useState } from 'react'
import Books from './Books'
import ListedBooks from './ListedBooks'
import Hero from './Hero'
import BookDetails from './BookDetails'
import Chart from './Chart'

function App() {
  const booksPromise = axios.get('booksData.json')
  // console.log(booksPromise)

  const [page, setPage] = useState('home')
  const [bookDetails, setBookDetails] = useState({})
  return (
    <>
      {page === 'home' && (
        <section>
          <Navbar setPage={setPage} page={page}></Navbar>
          <Hero setPage={setPage}></Hero>
          <Suspense fallback={<Spinner></Spinner>}>
            <Books booksPromise={booksPromise}></Books>
          </Suspense>
        </section>
      )}

      {page === 'listed-books' && (
        <section>
          <Suspense fallback={<SpinnerListed></SpinnerListed>}>
            <Navbar setPage={setPage} page={page}></Navbar>
            <ListedBooks booksPromise={booksPromise}
              setPage={setPage}
              bookDetails={bookDetails}
              setBookDetails={setBookDetails}></ListedBooks>
          </Suspense>
        </section>
      )}

      {page === 'book-details' && (
        <section>
          <Suspense fallback={<SpinnerListed></SpinnerListed>}>
            <Navbar setPage={setPage} page={page}></Navbar>
            <BookDetails bookDetails={bookDetails} setPage={setPage}></BookDetails>
          </Suspense>
        </section>
      )}

      {page === 'chart' && (
        <section>
          <Suspense fallback={<SpinnerListed></SpinnerListed>}>
            <Navbar setPage={setPage} page={page}></Navbar>
            <Chart booksPromise={booksPromise}></Chart>
          </Suspense>
        </section>
      )}


    </>
  )
}

export default App
