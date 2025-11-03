import React from "react";
import { Chip } from "@mui/material";
import "./AlbumCard.css";

const AlbumCard = ({ image, title, follows = 0, likes = 0, isSong = false }) => {
  return (
    <div className="album-card">
      <div className="album-image-wrapper">
        <img src={image} alt={title} className="album-image" />
      </div>

      <div className="album-info">
        <Chip
          label={isSong ? `${likes.toLocaleString()} Likes` : `${follows.toLocaleString()} Follows`}
          className="album-chip"
          color="primary"
        />
      </div>

      <div className="album-title-section">
        <span className="album-title">{title}</span>
      </div>
    </div>
  );
};

export default AlbumCard;
