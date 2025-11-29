import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import "./index.css";

import ShowList from "./components/ShowList.js";
import Create from "./components/Create.js";    
import Update from "./components/Update.js";


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <React.StrictMode>
        <Router>
            <Routes>
                <Route path="/" element={<ShowList />} />
                <Route path="/create" element={<Create />} />
                <Route path="/update" element={<Update />} />
            </Routes>
        </Router>
    </React.StrictMode>
);
