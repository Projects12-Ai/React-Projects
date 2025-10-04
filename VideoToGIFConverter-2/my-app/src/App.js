import React, { useState, useEffect } from "react";
import "./App.css";
import { FFmpeg } from "@ffmpeg/ffmpeg"; // ✅ Updated import
import { Button } from "./components/Button";
import { Inputfile } from "./components/Inputfile";
import { Header } from "./components/Header";
import { Resultimg } from "./components/Resultimage";
import { Inputvideo } from "./components/Inputvideo";
import { Dbutton } from "./components/Dbutton";

// ✅ Use FFmpeg class
const ffmpeg = new FFmpeg();

function App() {
  const [ready, setReady] = useState(false);
  const [video, setVideo] = useState(null);
  const [gif, setGif] = useState(null);

  // ✅ Load FFmpeg and set it as ready
  const load = async () => {
    await ffmpeg.load({
      corePath: window.location.origin + "/ffmpeg-core.js", // ⚠️ Make sure ffmpeg-core.js is hosted here
    });
    setReady(true);
  };

  useEffect(() => {
    load();
  }, []);

  const convertToGif = async () => {
    if (!video) return;

    // ✅ Convert file to Uint8Array and write to FS
    const data = new Uint8Array(await video.arrayBuffer());
    await ffmpeg.writeFile("video1.mp4", data);

    // ✅ Run FFmpeg command
    await ffmpeg.exec([
      "-i", "video1.mp4",
      "-t", "2.5",
      "-ss", "2.0",
      "-f", "gif",
      "out.gif",
    ]);

    // ✅ Read result from FS
    const output = await ffmpeg.readFile("out.gif");
    const url = URL.createObjectURL(new Blob([output.buffer], { type: "image/gif" }));
    setGif(url);
  };

  const download = (e) => {
    console.log(e.target.href);
    fetch(e.target.href, {
      method: "GET",
    })
      .then((response) => response.arrayBuffer())
      .then((buffer) => {
        const url = window.URL.createObjectURL(new Blob([buffer]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "image.gif");
        document.body.appendChild(link);
        link.click();
      })
      .catch((err) => console.error(err));
  };

  return ready ? (
    <div className="App">
      <Header />
      {video && <Inputvideo video={video} />}
      <Inputfile setVideo={setVideo} />
      <Button convertToGif={convertToGif} />
      <h1>Result</h1>
      {gif && <Resultimg gif={gif} />}
      {gif && <Dbutton gif={gif} download={download} />}
    </div>
  ) : (
    <p>Loading...</p>
  );
}

export default App;
