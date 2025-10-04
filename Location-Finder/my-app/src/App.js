import { useEffect, useState } from "react";
import { Map, Marker } from "react-map-gl";
import { ImLocation } from "react-icons/im";
import Fly from "./Components/Fly";
import "./App.css";

function App() {
  const [lat, setLat] = useState(22.5726);
  const [lon, setLon] = useState(88.3639);
  const [viewState, setViewState] = useState({
    latitude: lat,
    longitude: lon,
    zoom: 12,
    bearing: 0,
    pitch: 0,
  });

  // Animate map movement when lat/lon change
  useEffect(() => {
    setViewState((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lon,
      zoom: 12,
      transitionDuration: 1000, // Animate movement (1s)
    }));
  }, [lat, lon]);

  return (
    <Map
      mapboxAccessToken={"<YOUR_MAPBOX_ACCESS_TOKEN>"}
      {...viewState}
      onMove={(evt) => setViewState(evt.viewState)}
      mapStyle="mapbox://styles/mapbox/streets-v11"
      style={{ width: "100%", height: "100vh" }}
    >
      <Marker latitude={lat} longitude={lon}>
        <ImLocation size="30px" />
      </Marker>

      <Fly setLat={setLat} setLon={setLon} />
    </Map>
  );
}

export default App;
