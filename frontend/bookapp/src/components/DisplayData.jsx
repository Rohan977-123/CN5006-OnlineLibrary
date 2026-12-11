import React from "react";
import { Link } from "react-router-dom";

function Showbooks({ books }) {

    return books.map(book => (
        <tr key={book._id}>

            <td>{book.booktitle}</td>
            <td>{book.PubYear}</td>
            <td>{book.author}</td>
            <td>{book.Topic}</td>
            <td>{book.formate}</td>

            <td>
                <Link
                    to={"/edit/" + book._id}
                    className="btn btn-primary btn-sm"
                >
                    Edit
                </Link>
            </td>

            <td>
                <Link
                    to={"/Delete/" + book._id}
                    className="btn btn-danger btn-sm"
                >
                    Delete
                </Link>
            </td>

        </tr>
    ));
}

export default function DisplayData({ books }) {

    return (
        <div>
            <table className="table table-bordered table-striped">

                <thead>
                    <tr>
                        <th>Book Title</th>
                        <th>Publication Year</th>
                        <th>Author</th>
                        <th>Topic</th>
                        <th>Formate</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    <Showbooks books={books} />
                </tbody>

            </table>

            <p>Total Books: {books.length}</p>
        </div>
    );
}
