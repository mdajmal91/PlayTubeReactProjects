// src/pages/Home.jsx

import React, { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";

import videos from "../data/videos";

const Home = () => {

  // Search Video State
  const [searchVideo, setSearchVideo] =
    useState("");

  return (

    <div
      style={{
        background: "#0f0f0f",
        minHeight: "100vh",
        color: "white",
      }}
    >

      {/* Navbar */}

      <Navbar
        setSearchVideo={setSearchVideo}
      />

      <div
        style={{
          display: "flex",
        }}
      >

        {/* Sidebar */}

        <Sidebar />

        {/* Main */}

        <div
          style={{
            flex: 1,
            padding: "20px",
          }}
        >

          {/* YouTube Search Video */}

          {searchVideo && (

            <iframe
              width="100%"
              height="600"

              src={searchVideo}

              title="YouTube video player"

              frameBorder="0"

              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"

              allowFullScreen

              style={{
                borderRadius: "20px",
                marginBottom: "30px",
              }}
            ></iframe>

          )}

          {/* Videos Grid */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(320px,1fr))",
              gap: "20px",
            }}
          >

            {videos.map((video) => (

              <VideoCard
                key={video.id}
                video={video}
              />

            ))}

          </div>

        </div>

      </div>

    </div>

  );
};

export default Home;