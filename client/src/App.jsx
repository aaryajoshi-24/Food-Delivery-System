import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import RestaurantListing from "./pages/RestaurantListing";
import RestaurantDetails from "./pages/RestaurantDetails";
import RestaurantSearch from "./pages/RestaurantSearch";
import "./App.css";

// Mock Fallback Components for Teammate Module Integration Demo
const TeammateIntegrationMock = ({ moduleName, developerName, icon }) => (
  <div className="container" style={{ padding: "120px 24px", textAlign: "center" }}>
    <div className="empty-state">
      <span className="empty-state-icon" style={{ fontSize: "5rem" }}>{icon}</span>
      <h2 className="empty-state-title" style={{ fontSize: "2rem", marginTop: "16px" }}>
        {moduleName} Module
      </h2>
      <p className="empty-state-desc" style={{ fontSize: "1.1rem", margin: "16px 0 32px 0" }}>
        This page represents the integration point for <strong>{moduleName}</strong>, assigned to <strong>{developerName}</strong>. 
        Once their code is integrated, this placeholder will be replaced.
      </p>
      <Link to="/restaurants" className="btn btn-primary">
        Back to Restaurants
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation Header */}
        <Navbar />

        {/* Main Content Router */}
        <main className="main-content">
          <Routes>
            {/* Restaurant Module Pages (Aarya Joshi) */}
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<RestaurantListing />} />
            <Route path="/restaurants/:id" element={<RestaurantDetails />} />
            <Route path="/search" element={<RestaurantSearch />} />

            {/* Teammates Integration Demarcations */}
            <Route 
              path="/profile" 
              element={
                <TeammateIntegrationMock 
                  moduleName="Customer Authentication" 
                  developerName="K R Aaggney (Member 1)" 
                  icon="👤" 
                />
              } 
            />
            <Route 
              path="/cart" 
              element={
                <TeammateIntegrationMock 
                  moduleName="Cart" 
                  developerName="Kaklotar Mansi (Member 4)" 
                  icon="🛒" 
                />
              } 
            />
            <Route 
              path="/orders" 
              element={
                <TeammateIntegrationMock 
                  moduleName="Orders" 
                  developerName="Loga Shree S (Member 5)" 
                  icon="📋" 
                />
              } 
            />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
