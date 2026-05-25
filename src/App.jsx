import { useState } from "react";

function App() {

  const [input, setInput] = useState("");
  const [response, setResponse] = useState(null);

  const submitData = async () => {

    try {

      const jsonData = JSON.parse(input);

      const res = await fetch(
        "https://timepassapi.onrender.com/bfhl",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(jsonData)
        }
      );

      const data = await res.json();

      setResponse(data);

    } catch (error) {

      alert("Invalid JSON");

    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>Bajaj Frontend</h1>

      <textarea
        rows="10"
        cols="50"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='{"data":["A","1","7","b"]}'
      />

      <br /><br />

      <button onClick={submitData}>
        Submit
      </button>

      <br /><br />

      <pre>
        {JSON.stringify(response, null, 2)}
      </pre>

    </div>
  );
}

export default App;