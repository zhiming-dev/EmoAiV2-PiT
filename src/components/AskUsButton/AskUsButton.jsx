import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import "./AskUsButton.css";

export default function AskUsButton (){

    return (
        <NavLink to="/ask_us">
            <motion.button 
                className="button ask-us-button"
                type="button"
                title="Ask us anything!"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.8 }}
                id="askUsButton"
            >
                <i className="bx bx-message-square-dots bx-tada-hover" />
                <span className="text">Contact us</span>
            </motion.button>
        </NavLink>
    );
}
