

import React from "react";

const Sidebar = () => {

  return (

    <div
      style={{
        width: "230px",
        height: "calc(100vh - 65px)",
        background: "#0f0f0f",
        color: "white",
        padding: "15px 10px",
        boxSizing: "border-box",
        overflowY: "auto",
        borderRight: "1px solid #222",
        position: "sticky",
        top: "65px",
      }}
    >

      {/* TOP MENU */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >

        {/* Home */}

        <div style={menuStyle}>
          <span>🏠</span>
          <p style={textStyle}>Home</p>
        </div>

        {/* Shorts */}

        <div style={menuStyle}>
          <span>🎬</span>
          <p style={textStyle}>Shorts</p>
        </div>

        {/* Subscription */}

        <div style={menuStyle}>
          <span>📺</span>
          <p style={textStyle}>Subscriptions</p>
        </div>

      </div>

      {/* Divider */}

      <hr
        style={{
          border: "1px solid #222",
          margin: "18px 0",
        }}
      />

      {/* YOU SECTION */}

      <h3
        style={{
          fontSize: "16px",
          marginBottom: "15px",
          paddingLeft: "10px",
        }}
      >
        You
      </h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >

        {/* History */}

        <div style={menuStyle}>
          <span>🕘</span>
          <p style={textStyle}>History</p>
        </div>

        {/* Playlist */}

        <div style={menuStyle}>
          <span>📂</span>
          <p style={textStyle}>Playlists</p>
        </div>

        {/* Videos */}

        <div style={menuStyle}>
          <span>🎥</span>
          <p style={textStyle}>Your Videos</p>
        </div>

        {/* Watch Later */}

        <div style={menuStyle}>
          <span>⏰</span>
          <p style={textStyle}>Watch Later</p>
        </div>

        {/* Liked */}

        <div style={menuStyle}>
          <span>👍</span>
          <p style={textStyle}>Liked Videos</p>
        </div>

      </div>

      {/* Divider */}

      <hr
        style={{
          border: "1px solid #222",
          margin: "18px 0",
        }}
      />

      {/* SUBSCRIPTIONS */}

      <h3
        style={{
          fontSize: "16px",
          marginBottom: "15px",
          paddingLeft: "10px",
        }}
      >
        Subscriptions
      </h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >

        <div style={menuStyle}>
          <img
            src="https://i.pravatar.cc/30?img=1"
            alt=""
            style={profileStyle}
          />
          <p style={textStyle}>
            Dhruv Rathee
          </p>
        </div>

        <div style={menuStyle}>
          <img
            src="https://i.pravatar.cc/30?img=2"
            alt=""
            style={profileStyle}
          />
          <p style={textStyle}>
            BeerBiceps
          </p>
        </div>

        <div style={menuStyle}>
          <img
            src="https://i.pravatar.cc/30?img=3"
            alt=""
            style={profileStyle}
          />
          <p style={textStyle}>
            Sandeep Maheshwari
          </p>
        </div>

        <div style={menuStyle}>
          <img
            src="https://i.pravatar.cc/30?img=4"
            alt=""
            style={profileStyle}
          />
          <p style={textStyle}>
            Tech Burner
          </p>
        </div>

      </div>

      {/* Divider */}

      <hr
        style={{
          border: "1px solid #222",
          margin: "18px 0",
        }}
      />

      {/* EXPLORE */}

      <h3
        style={{
          fontSize: "16px",
          marginBottom: "15px",
          paddingLeft: "10px",
        }}
      >
        Explore
      </h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >

        <div style={menuStyle}>
          <span>🔥</span>
          <p style={textStyle}>Trending</p>
        </div>

        <div style={menuStyle}>
          <span>🎵</span>
          <p style={textStyle}>Music</p>
        </div>

        <div style={menuStyle}>
          <span>🎮</span>
          <p style={textStyle}>Gaming</p>
        </div>

        <div style={menuStyle}>
          <span>📰</span>
          <p style={textStyle}>News</p>
        </div>

        <div style={menuStyle}>
          <span>🏆</span>
          <p style={textStyle}>Sports</p>
        </div>

      </div>

    </div>

  );
};

/* MENU STYLE */

const menuStyle = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
  padding: "10px",
  borderRadius: "10px",
  cursor: "pointer",
  transition: "0.3s",
};

/* TEXT STYLE */

const textStyle = {
  margin: 0,
  fontSize: "15px",
};

/* PROFILE STYLE */

const profileStyle = {
  width: "30px",
  height: "30px",
  borderRadius: "50%",
};

export default Sidebar;