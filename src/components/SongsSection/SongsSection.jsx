import React, { useEffect, useState } from "react";
import axios from "axios";
import { Tabs, Tab } from "@mui/material";
import Carousel from "../Carousel/Carousel";
import "./SongsSection.css";

const SongsSection = () => {
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([{ key: "all", label: "All" }]);
  const [selectedGenre, setSelectedGenre] = useState("all");

  // Fetch songs
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get("https://qtify-backend.labs.crio.do/songs");
        setSongs(res.data);
      } catch (err) {
        console.error("Failed to fetch songs", err);
      }
    };
    fetchSongs();
  }, []);

  // Fetch genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await axios.get("https://qtify-backend.labs.crio.do/genres");
        setGenres((prev) => [...prev, ...res.data.data]);
      } catch (err) {
        console.error("Failed to fetch genres", err);
      }
    };
    fetchGenres();
  }, []);

  // Filter songs by selected genre
  const filteredSongs =
    selectedGenre === "all"
      ? songs
      : songs.filter((song) => song.genre.key === selectedGenre);

  return (
    <div className="section songs-section">
      <div className="section-header">
        <h2>Songs</h2>
      </div>

      <Tabs
        value={selectedGenre}
        onChange={(e, newValue) => setSelectedGenre(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        className="songs-tabs"
      >
        {genres.map((genre) => (
          <Tab key={genre.key} value={genre.key} label={genre.label} />
        ))}
      </Tabs>

      <div className="songs-carousel">
        <Carousel
          items={filteredSongs.map((song) => ({
            ...song,
            isSong: true, // tell AlbumCard to show Likes
          }))}
        />
      </div>
    </div>
  );
};

export default SongsSection;
