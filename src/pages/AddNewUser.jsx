import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaPhone, FaEnvelope, FaClock, FaTag, FaSave, FaArrowLeft } from 'react-icons/fa';
import { supabase } from "../lib/supabaseClient"
import './addNewUser.css';

export default function AddNewUser() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    lengthOfStay: '',
    status: 'Signed In',
    amenities: {
      conference: false,
      pool: false,
      restaurant: false,
      spa: false
    },
    purpose: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form data when in edit mode
  useEffect(() => {
    if (location.state?.editMode && location.state?.visitorData) {
      const visitor = location.state.visitorData;
      setIsEditMode(true);
      setEditingId(visitor.id);
      
      // Parse amenities string back to object
      const amenitiesArray = visitor.amenities ? visitor.amenities.split(',') : [];
      const amenitiesObj = {
        conference: amenitiesArray.includes('conference'),
        pool: amenitiesArray.includes('pool'),
        restaurant: amenitiesArray.includes('restaurant'),
        spa: amenitiesArray.includes('spa')
      };

      setFormData({
        name: visitor.name || '',
        phone: visitor.phone || '',
        email: visitor.email || '',
        lengthOfStay: visitor.lengthOfStay || '',
        status: visitor.status || 'Signed In',
        amenities: amenitiesObj,
        purpose: visitor.purpose || ''
      });
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: {
        ...prev.amenities,
        [amenity]: !prev.amenities[amenity]
      }
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.lengthOfStay.trim()) newErrors.lengthOfStay = 'Length of stay is required';
    if (!formData.purpose.trim()) newErrors.purpose = 'Purpose is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Prepare data for Supabase - matching your exact schema column names
      const visitorData = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        lengthOfStay: formData.lengthOfStay,
        status: formData.status,
        purpose: formData.purpose,
        amenities: Object.keys(formData.amenities)
          .filter(key => formData.amenities[key])
          .join(',')
      };

      console.log(`${isEditMode ? 'Updating' : 'Creating'} visitor data:`, visitorData);

      let data, error;

      if (isEditMode) {
        // Update existing visitor
        ({ data, error } = await supabase
          .from('visitors')
          .update(visitorData)
          .eq('id', editingId)
          .select());
      } else {
        // Insert new visitor
        ({ data, error } = await supabase
          .from('visitors')
          .insert([visitorData])
          .select());
      }

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log(`Successfully ${isEditMode ? 'updated' : 'saved'} visitor:`, data);

      // Navigate back to visitors page with success message
      navigate('/dashboard/visitors', { 
        state: { 
          message: `Visitor ${isEditMode ? 'updated' : 'added'} successfully!`,
          type: 'success'
        } 
      });

    } catch (error) {
      console.error(`Error ${isEditMode ? 'updating' : 'saving'} visitor:`, error);
      
      setErrors(prev => ({
        ...prev,
        submit: error.message || `Failed to ${isEditMode ? 'update' : 'save'} visitor. Please try again.`
      }));
      
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/visitors');
  };

  return (
    <div className="add-user-container">
      <div className="form-header">
        <button className="back-btn" onClick={handleCancel}>
          <FaArrowLeft />
          <span>Back to Visitors</span>
        </button>
        <h1 className="form-title">{isEditMode ? 'Edit Visitor' : 'Add New Visitor'}</h1>
        <p className="form-subtitle">
          {isEditMode ? 'Update the visitor details below' : 'Fill in the details to register a new hotel visitor'}
        </p>
      </div>

      <div className="form-wrapper">
        <form onSubmit={handleSubmit} className="visitor-form">
          {/* Show general submit error if exists */}
          {errors.submit && (
            <div className="error-banner">
              {errors.submit}
            </div>
          )}

          {/* Personal Information Section */}
          <div className="form-section">
            <h3 className="section-title">
              <FaUser className="section-icon" />
              Personal Information
            </h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Enter visitor's full name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="(123) 456-7890"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="visitor@example.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="status">Check-in Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Signed In">Signed In</option>
                  <option value="Signed Out">Signed Out</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stay Information Section */}
          <div className="form-section">
            <h3 className="section-title">
              <FaClock className="section-icon" />
              Stay Information
            </h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="lengthOfStay">Length of Stay *</label>
                <input
                  type="text"
                  id="lengthOfStay"
                  name="lengthOfStay"
                  value={formData.lengthOfStay}
                  onChange={handleInputChange}
                  className={errors.lengthOfStay ? 'error' : ''}
                  placeholder="e.g., 3 days, 1 week"
                />
                {errors.lengthOfStay && <span className="error-message">{errors.lengthOfStay}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="purpose">Purpose of Visit *</label>
                <input
                  type="text"
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleInputChange}
                  className={errors.purpose ? 'error' : ''}
                  placeholder="Conference, Vacation, Business, etc."
                />
                {errors.purpose && <span className="error-message">{errors.purpose}</span>}
              </div>
            </div>
          </div>

          {/* Amenities Section */}
          <div className="form-section">
            <h3 className="section-title">
              <FaTag className="section-icon" />
              Hotel Amenities
            </h3>
            
            <div className="amenities-grid">
              {Object.keys(formData.amenities).map(amenity => (
                <div key={amenity} className="amenity-item">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.amenities[amenity]}
                      onChange={() => handleAmenityChange(amenity)}
                    />
                    <span className="checkbox-custom"></span>
                    <span className="amenity-name">
                      {amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="cancel-btn"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="submit-btn"
            >
              <FaSave className="btn-icon" />
              {isSubmitting ? (isEditMode ? 'Updating...' : 'Saving...') : (isEditMode ? 'Update Visitor' : 'Save Visitor')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}