import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabaseClient"
import "./visitors.css";

export default function VisitorsTab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [visitors, setVisitors] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const visitorsPerPage = 5;

  useEffect(() => {
    const fetchVisitors = async () => {
      let { data, error } = await supabase.from("visitors").select("*");
      if (error) {
        console.error("Error fetching visitors:", error.message);
      } else {
        setVisitors(data);
      }
    };

    fetchVisitors();

    // Handle success messages from navigation state
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
      // Clear the message after 3 seconds
      setTimeout(() => setSuccessMessage(""), 3000);
      // Clear the navigation state
      navigate(location.pathname, { replace: true });
    }
  }, [location.state, navigate, location.pathname]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this visitor?")) {
      const { error } = await supabase.from("visitors").delete().eq("id", id);
      if (error) {
        console.error("Delete error:", error.message);
        alert("Failed to delete visitor. Please try again.");
      } else {
        setVisitors(visitors.filter((visitor) => visitor.id !== id));
        setSuccessMessage("Visitor deleted successfully!");
        setTimeout(() => setSuccessMessage(""), 3000);
      }
    }
  };

  const handleEdit = (visitor) => {
    // Navigate to the add new user page with edit mode and visitor data
    navigate("/dashboard/visitors/add-new", { 
      state: { 
        editMode: true, 
        visitorData: visitor 
      } 
    });
  };

  // Filtering & Pagination
  const filteredVisitors = visitors.filter((visitor) =>
    visitor.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastVisitor = currentPage * visitorsPerPage;
  const indexOfFirstVisitor = indexOfLastVisitor - visitorsPerPage;
  const currentVisitors = filteredVisitors.slice(
    indexOfFirstVisitor,
    indexOfLastVisitor
  );

  const totalPages = Math.ceil(filteredVisitors.length / visitorsPerPage);

  return (
    <div className="visitors-container">
      {/* Success Message */}
      {successMessage && (
        <div className="success-message" style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '10px 15px',
          borderRadius: '4px',
          marginBottom: '20px',
          border: '1px solid #c3e6cb'
        }}>
          {successMessage}
        </div>
      )}

      <div className="page-header">
        <h1 className="page-title">Visitor Dashboard</h1>
        <button
          className="add-user-btn"
          onClick={() => navigate("/dashboard/visitors/add-new")}
        >
          Add new user
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        className="search-input"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Visitor Name</th>
              <th>Contact Info</th>
              <th>Length of Stay</th>
              <th>Status</th>
              <th>Amenities</th>
              <th>Purpose</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentVisitors.map((visitor) => (
              <tr key={visitor.id}>
                <td>
                  <div className="user-profile">
                    <span className="user-name">{visitor.name}</span>
                  </div>
                </td>
                <td>
                  <div className="contact-info">
                    <div className="contact-phone">{visitor.phone}</div>
                    <div className="contact-email">{visitor.email}</div>
                  </div>
                </td>
                <td>{visitor.lengthOfStay}</td>
                <td>
                  <span
                    className={`status-badge ${
                      visitor.status === "Signed In"
                        ? "status-signed-in"
                        : "status-signed-out"
                    }`}
                  >
                    {visitor.status}
                  </span>
                </td>
                <td>{visitor.amenities}</td>
                <td>{visitor.purpose}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="action-btn edit"
                      onClick={() => handleEdit(visitor)}
                      title="Edit visitor"
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => handleDelete(visitor.id)}
                      title="Delete visitor"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {currentVisitors.length === 0 && (
          <div className="no-results" style={{
            textAlign: 'center',
            padding: '40px',
            color: '#666',
            fontSize: '16px'
          }}>
            {filteredVisitors.length === 0 && searchTerm ? 
              `No visitors found matching "${searchTerm}"` : 
              'No visitors found. Click "Add new user" to get started.'}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <div className="pagination-numbers">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={`pagination-number ${
                  currentPage === index + 1 ? "active" : ""
                }`}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            className="pagination-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}