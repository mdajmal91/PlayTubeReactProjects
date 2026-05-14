// src/pages/Video.jsx

import React from "react";
import { useParams } from "react-router-dom";

import videos from "../data/videos";

const Video = () => {

  const { id } = useParams();

  const video = videos.find(
    (item) => item.id === Number(id)
  );

  // If video not found
  if (!video) {
    return (
      <h1
        style={{
          color: "white",
          background: "#0f0f0f",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Video Not Found
      </h1>
    );
  }

  return (

    <div
      style={{
        background: "#0f0f0f",
        minHeight: "100vh",
        padding: "30px",
        color: "white",
      }}
    >

      {/* Video Player */}
      <video
        controls
        autoPlay
        style={{
          width: "100%",
          maxHeight: "600px",
          borderRadius: "20px",
          background: "black",
        }}
      >

        <source
          src={video.videoUrl}
          type="video/mp4"
        />

        Your browser does not support video.

      </video>

      {/* Video Title */}
      <h1
        style={{
          marginTop: "20px",
          fontSize: "28px",
          fontWeight: "bold",
        }}
      >
        {video.title}
      </h1>

      {/* Channel Name */}
      <p
        style={{
          color: "#aaa",
          marginTop: "10px",
          fontSize: "18px",
        }}
      >
        {video.channel}
      </p>

      {/* Views & Time */}
      <p
        style={{
          color: "#777",
          marginTop: "5px",
        }}
      >
        {video.views} • {video.time}
      </p>

    </div>

  );
};

export default Video;