import React, { useState } from "react";
import axios from "axios";

export default function Book_Form() {

    let url = "http://127.0.0.1:5001/";

    const [state, setState] = useState({
        booktitle: "",
        author: "",
        formate: "",
        Topic: "",
        PubYear: 1990
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;

        setState({
            ...state,
            [e.target.name]: value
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

        axios.post(url + "addbooks", bookdata)
            .then(res => {
                console.log(res.data);
                setMessage(res.data.books);
            })
            .catch(error => {
                console.error(error);
                setMessage("Failed to add book");
            });
    };

    return (
        <div style={{ marginTop: 10 }}>
            <h3>Add Book</h3>

            <form onSubmit={OnSubmit} method="Post">

                <div className="form-group mb-3">
                    <label>Book Title: </label>
                    <input
                        className="form-control"
                        type="text"
                        name="booktitle"
                        value={state.booktitle}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label>Book Authors: </label>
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
                        required
                    >
                        <option value="">Select Topic</option>
                        <option value="Computer Science">CS</option>
                        <option value="Programming">Programming</option>
                        <option value="Data Science">Data Science</option>
                        <option value="AI">AI</option>
                        <option value="Engineering">Engineering</option>
                    </select>
                </div>

                <div className="form-group mb-3">
                    <label>Formate: </label>

                    <div className="form-check form-check-inline">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="formate"
                            value="Hard Copy"
                            checked={state.formate === "Hard Copy"}
                            onChange={handleChange}
                            required
                        />
                        <label className="form-check-label">
                            Hard Copy
                        </label>
                    </div>

                    <div className="form-check form-check-inline">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="formate"
                            value="Electronic Copy"
                            checked={state.formate === "Electronic Copy"}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">
                            Electronic Copy
                        </label>
                    </div>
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
                    <input
                        type="submit"
                        value="Add this book"
                        className="btn btn-primary"
                    />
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
