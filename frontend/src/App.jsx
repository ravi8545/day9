import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";
const App = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");
  const [editText, setEditText] = useState("");

  //GET API
  function fetchNotes() {
    axios.get("https://backend-1-zlg1.onrender.com/api/notes").then((res) => {
      setNotes(res.data.notes);
    });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function handle(e) {
    e.preventDefault();
    const [title, description] = e.target.elements;
    console.log(title.value, description.value);

    //post api

    axios
      .post("https://backend-1-zlg1.onrender.com/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        console.log(res.data);
        fetchNotes();
      });

    setTitle("");
    setDes("");
  }

  //delete api

  function handleDelete(id) {
    axios.delete("https://backend-1-zlg1.onrender.com/api/notes/" + id).then((res) => {
      console.log(res.data);
    });
    fetchNotes();
  }

  //patch api
  function updateNote(noteId) {
    axios.patch(`https://backend-1-zlg1.onrender.com/api/notes/${noteId}`, {
      description: editText,
    });
    setEditText("");
    fetchNotes();
  }

  return (
    <div>
      <form onSubmit={handle}>
        <input
          type="text"
          name="title"
          placeholder="enter title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <input
          type="text"
          name="description"
          placeholder="enter description"
          value={des}
          onChange={(e) => {
            setDes(e.target.value);
          }}
        />
        <button>Submit</button>
      </form>

      <div className="container">
        {notes.map((elem, idx) => {
          return (
            <div key={idx} className="cards">
              <h1>{elem.title}</h1>
              <p>{elem.description}</p>
              <input
                type="text"
                name="description"
                placeholder="update"
                onChange={(e) => {
                  setEditText(e.target.value);
                }}
              />
              <button
                onClick={() => {
                  updateNote(elem._id);
                }}
              >
                Update
              </button>
              <button
                onClick={() => {
                  handleDelete(elem._id);
                }}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
