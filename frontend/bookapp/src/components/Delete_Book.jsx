import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

export default function DeleteBook() {

    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [message, setMessage] = useState("");
    const [deleted, setDeleted] = useState(false);

    useEffect(() => {

        axios.get("http://127.0.0.1:5001/getbook/" + id)

            .then(res => {
                setBook(res.data);
            })

            .catch(error => {
                console.error(error);
                setMessage("Unable to retrieve book");
            });

    }, [id]);

    const handleDelete = () => {

        axios.post("http://127.0.0.1:5001/deleteBook/" + id)

            .then(res => {
                console.log(res.data);
                setMessage(res.data);
                setDeleted(true);
            })

            .catch(error => {
                console.error(error);
                setMessage("Failed to delete book");
            });
    };

    return (
        <div style={{ marginTop: 10 }}>

            <h3>Delete Book</h3>

            {book && !deleted && (
                <div>

                    <p>Book Title: {book.booktitle}</p>
                    <p>Author: {book.author}</p>
                    <p>Publication Year: {book.PubYear}</p>
                    <p>Topic: {book.Topic}</p>
                    <p>Formate: {book.formate}</p>

                    <p>Are you sure you want to delete this book?</p>

                    <button
                        className="btn btn-danger"
                        onClick={handleDelete}
                    >
                        Delete Book
                    </button>

                </div>
            )}

            <p className="mt-3">{message}</p>

            <Link
                to="/DisplayBooksF1"
                className="btn btn-secondary"
            >
                Back to All Books
            </Link>

        </div>
    );
}
