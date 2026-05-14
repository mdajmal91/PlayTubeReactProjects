

import React from "react";

import {
  FaHome,
  FaPlusCircle,
  FaUserCircle,
} from "react-icons/fa";

import {
  MdSubscriptions,
} from "react-icons/md";

import {
  SiYoutubeshorts,
} from "react-icons/si";

const MobileBottomNav = () => {

  return (

    <div className="mobile-bottom-nav">

      {/* HOME */}

      <div className="bottom-item active">

        <FaHome className="bottom-icon" />

        <span>Home</span>

      </div>

      {/* SHORTS */}

      <div className="bottom-item">

        <SiYoutubeshorts className="bottom-icon" />

        <span>Shorts</span>

      </div>

      {/* CREATE BUTTON */}

      <div className="bottom-item create-btn">

        <FaPlusCircle className="create-icon" />

      </div>

      {/* SUBSCRIPTIONS */}

      <div className="bottom-item">

        <MdSubscriptions className="bottom-icon" />

        <span>Subscriptions</span>

      </div>

      {/* YOU */}

      <div className="bottom-item">

        <FaUserCircle className="bottom-icon" />

        <span>You</span>

      </div>

    </div>

  );
};

export default MobileBottomNav;