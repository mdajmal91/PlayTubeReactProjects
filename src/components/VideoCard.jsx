// src/components/VideoCard.jsx

import React from "react";

import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {

  return (

    <Link
      to={`/video/${video.id}`}
      style={{
        textDecoration: "none",
      }}
    >

      <div
        className="video-card"
      >

        <img
          src={video.thumbnail}
          alt=""
          className="video-thumb"
        />

        <div className="video-content">

          <h3 className="video-title">
            {video.title}
          </h3>

          <p className="video-channel">
            {video.channel}
          </p>

          <p className="video-info">
            1.2M views • 2 days ago
          </p>

        </div>

      </div>

    </Link>

  );
};

export default VideoCard;