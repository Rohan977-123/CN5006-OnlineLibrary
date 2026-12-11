import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function Book_UpDateForm() {

    const { id } = useParams();

    const [state, setState] = useState({
        booktitle: "",
        author: "",
        formate: "",
        Topic: "",
        PubYear: 1990
    });

    const [loaded, setLoaded] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {

        setLoaded(false);
        setMessage("");

        axios.get("http://127.0.0.1:5001/getbook/" + id)

            .then(res => {
                setState(res.data);
                setLoaded(true);
            })

            .catch(error => {
                console.error(error);
                setMessage("Unable to retrieve book");
            });

    }, [id]);

    const handleChange = (e) => {

        setState({
            ...state,
            [e.target.name]: e.target.value
        });
    };

    const OnSubmit = (e) => {

        e.preventDefault();

        const bookdata = {
            booktitle: state.booktitle,
            PubYear: state.PubYear,
            author: state.author,
            Topic: state.Topic,
            formate: state.formate
        };

        axios.post(
            "http://127.0.0.1:5001/updatebook/" + id,
            bookdata
        )

        .then(res => {
            console.log(res.data);
            setMessage(res.data.message);
        })

        .catch(error => {
            console.error(error);
            setMessage("Failed to update book");
        });
    };

    if (!loaded) {
        return <p>{message || "Loading book details..."}</p>;
    }

    return (
        <div style={{ marginTop: 10 }}>

            <h3>Update Book</h3>

            <form onSubmit={OnSubmit}>

                <div className="form-group mb-3">
                    <label>Book Title:</label>

                    <input
                        className="form-control"
                        name="booktitle"
                        value={state.booktitle}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label>Book Authors:</label>

                    <input
                        className="form-control"
                        name="author"
                        value={state.author}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group mb-3">
                    <label>Pick Book topic:</label>

                    <select
                        className="form-control"
                        name="Topic"
                        value={state.Topic}
                        onChange={handleChange}
                    >
                        <option value="">Select Topic</option>
                        <option value="Computer Science">CS</option>
                        <option value="Programming">Programming</option>
                        <option value="Data Science">Data Science</option>
                        <option value="AI">AI</option>
                        <option value="Engineering">Engineering</option>
                    </select>
                </div>

                <div className="mb-3">

                    <label>Formate: </label>

                    <input
                        type="radio"
                        name="formate"
                        value="Hard Copy"
                        checked={state.formate === "Hard Copy"}
                        onChange={handleChange}
                    /> Hard Copy

                    {" "}

                    <input
                        type="radio"
                        name="formate"
                        value="Electronic Copy"
                        checked={state.formate === "Electronic Copy"}
                        onChange={handleChange}
                    /> Electronic Copy

                </div>

                <div className="mb-3">

                    <label>
                        Publication Year (between 1980 and 2025):
                        {" "}{state.PubYear}
                    </label>

                    <input
                        className="form-range"
                        type="range"
                        name="PubYear"
                        min="1980"
                        max="2025"
                        value={state.PubYear}
                        onChange={handleChange}
                    />

                </div>

                <div className="text-center">
                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Update Book
                    </button>
                </div>

            </form>

            {message && (
                <p className="mt-3 text-center">
                    {message}
                </p>
            )}

        </div>
    );
}
