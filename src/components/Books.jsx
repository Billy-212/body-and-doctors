export default function Books({ books }) {
  return (
    <ul className="books">
      {books.map((book) => (
        <li key={book.url} className="book">
          <div>
            <h3>{book.title}</h3>
            <p className="book__authors">{book.authors}</p>
          </div>
          <div>
            <p>{book.about}</p>
            <p className="book__facts">
              {book.level} level, in {book.language}. Licence:{' '}
              {book.license.url ? <a href={book.license.url}>{book.license.name}</a> : book.license.name}
            </p>
          </div>
          <a className="button" href={book.url} aria-label={`Read ${book.title} for free`}>
            Read for free
          </a>
        </li>
      ))}
    </ul>
  )
}
