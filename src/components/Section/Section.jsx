import React, { useEffect, useState } from "react";
import axios from "axios";
import AlbumCard from "../Card/AlbumCard";
import Carousel from "../Carousel/Carousel";
import "./Section.css";

const Section = ({ title, type }) => {
  const [albums, setAlbums] = useState([]);
  const [collapsed, setCollapsed] = useState(true); 

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const url =
          type === "new"
            ? "https://qtify-backend.labs.crio.do/albums/new"
            : "https://qtify-backend.labs.crio.do/albums/top";
        const res = await axios.get(url);
        setAlbums(res.data);
      } catch (err) {
        console.error("Failed to fetch albums", err);
      }
    };
    fetchAlbums();
  }, [type]);

  const toggleCollapse = () => setCollapsed((prev) => !prev);

  return (
    <div className="section">
      <div className="section-header">
        <h2>{title}</h2>
        <button className="collapse-btn" onClick={toggleCollapse}>
          {collapsed ? "Show All" : "Collapse"}
        </button>
      </div>

      {collapsed ? (
        <Carousel items={albums} />
      ) : (
        <div className="album-grid">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              image={album.image}
              title={album.title}
              follows={album.follows}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Section;
