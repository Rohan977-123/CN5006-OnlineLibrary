import React, { useState, useEffect } from "react";
import axios from "axios";
import DisplayData from "./DisplayData";

export default function FncDisplayBooks() {

    const [Books, setBooks] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {

        axios.get("http://127.0.0.1:5001/allbooks")

            .then(res => {
                setBooks(res.data);
            })

            .catch(error => {
                console.error(error);
                setError("Unable to retrieve books from server");
            });

    }, []);

    return (
        <div style={{ marginTop: 10 }}>

            <h3>Display All Books</h3>

            {error && <p>{error}</p>}

            <DisplayData books={Books} />

        </div>
    );
}
