// src/components/Navbar.jsx

import React, { useState } from "react";

const Navbar = () => {

  const [search, setSearch] = useState("");

  // Voice Search
  const startVoiceSearch = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert("Voice Search Not Supported");

      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      setSearch(transcript);

    };

  };

  // Search Function
  const handleSearch = () => {

    if (search.trim() !== "") {

      window.location.href =
        `https://www.youtube.com/results?search_query=${search}`;

    }

  };

  return (

    <div
      style={{
        width: "100%",
        height: "70px",
        background: "#0f0f0f",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "1px solid #222",
      }}
    >

      {/* LEFT */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >

        {/* Menu */}

        <div
          style={{
            color: "white",
            fontSize: "24px",
            cursor: "pointer",
          }}
        >
          ☰
        </div>

        {/* Logo */}

        <h1
          style={{
            color: "white",
            fontSize: "28px",
            fontWeight: "bold",
            cursor: "pointer",
            margin: 0,
          }}
        >
          <span style={{ color: "red" }}>
            ▶
          </span>{" "}
          PlayTube
        </h1>

      </div>

      {/* CENTER */}

      <div
        style={{
          width: "50%",
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >

        {/* Search Box */}

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            background: "#121212",
            border: "1px solid #303030",
            borderRadius: "40px",
            overflow: "hidden",
            height: "45px",
          }}
        >

          <input
            type="text"
            placeholder="Search"
            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }

            onKeyDown={(e) => {

              if (e.key === "Enter") {

                handleSearch();

              }

            }}

            style={{
              flex: 1,
              height: "100%",
              border: "none",
              outline: "none",
              background: "transparent",
              color: "white",
              padding: "0 20px",
              fontSize: "16px",
            }}
          />

          {/* Search Button */}

          <button
            onClick={handleSearch}

            style={{
              width: "70px",
              height: "100%",
              border: "none",
              background: "#222222",
              color: "white",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            🔍
          </button>

        </div>

        {/* Mic */}

        <button
          onClick={startVoiceSearch}

          style={{
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            border: "none",
            background: "#222222",
            color: "white",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          🎤
        </button>

      </div>

      {/* RIGHT */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >

        {/* Notification */}

        <div
          style={{
            color: "white",
            fontSize: "22px",
            cursor: "pointer",
          }}
        >
          🔔
        </div>

        {/* Profile */}

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"

          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
          }}
        />

      </div>

    </div>

  );
};

export default Navbar;