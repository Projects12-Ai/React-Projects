import './App.css';
import { useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import movieTrailer from 'movie-trailer';

function App() {
  const [video, setVideo] = useState("inception");
  const [videoURL, setVideoURL] = useState("");

  useEffect(() => {
    handleSearch();
  }, []);

  function handleSearch() {
    movieTrailer(video)
      .then((res) => {
        if (res) {
          setVideoURL(res);
        } else {
          alert("Trailer not found");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Error fetching trailer");
      });
  }

  return (
    <div className='App'>
      <div className='search-box'>
        <label>Search for any movies/shows: </label>
        <input
          type='text'
          onChange={(e) => setVideo(e.target.value)}
          placeholder='e.g. Inception'
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {videoURL && <ReactPlayer url={videoURL} controls={true} />}
    </div>
  );
}

export default App;
