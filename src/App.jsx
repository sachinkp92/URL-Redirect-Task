import { useState } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState(""); // input value
  const [finalUrl, setFinalUrl] = useState(""); // link to show

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.startsWith("https")) {
      alert("Enter valid URL");
      setUrl("");
      return;
    } else {
      setFinalUrl(url.trim());
      setUrl("");
    }
  };

  return (
    <div className="app">
      <h1>Wheregoes - Link Tester</h1>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="checker">
        <input
          type="text"
          placeholder="Enter URL (e.g. https://google.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button type="submit">Create Link</button>
      </form>

      {/* Show clickable link */}
      {finalUrl && (
        <p className="redirect-link">
          Redirect Link:{" "}
          <a href={finalUrl} target="_blank" rel="noreferrer">
            {finalUrl}
          </a>
        </p>
      )}
    </div>
  );
}

export default App;
