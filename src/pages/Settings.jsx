import React, { useState } from 'react';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    desktop: false
  });
  const [preferences, setPreferences] = useState({
    theme: 'light',
    language: 'en',
    timezone: 'UTC-5',
    currency: 'USD'
  });

  const handleNotificationChange = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your hotel dashboard preferences and configurations</p>
      </div>

      <div className="settings-content">
        {/* Settings Navigation */}
        <div className="settings-nav">
          <button 
            className={`nav-item ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            General
          </button>
          <button 
            className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            Notifications
          </button>
          <button 
            className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            Security
          </button>
          <button 
            className={`nav-item ${activeTab === 'integrations' ? 'active' : ''}`}
            onClick={() => setActiveTab('integrations')}
          >
            Integrations
          </button>
        </div>

        {/* Settings Content */}
        <div className="settings-main">
          {activeTab === 'general' && (
            <div className="settings-section">
              <h2>General Settings</h2>
              
              <div className="setting-group">
                <h3>Hotel Information</h3>
                <div className="form-row">
                  <div className="form-field">
                    <label>Hotel Name</label>
                    <input type="text" defaultValue="Grand Vista Hotel" />
                  </div>
                  <div className="form-field">
                    <label>Location</label>
                    <input type="text" defaultValue="New York, NY" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Contact Email</label>
                    <input type="email" defaultValue="info@grandvista.com" />
                  </div>
                  <div className="form-field">
                    <label>Phone Number</label>
                    <input type="tel" defaultValue="+1 (555) 123-4567" />
                  </div>
                </div>
              </div>

              <div className="setting-group">
                <h3>Display Preferences</h3>
                <div className="form-row">
                  <div className="form-field">
                    <label>Theme</label>
                    <select 
                      value={preferences.theme} 
                      onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Language</label>
                    <select 
                      value={preferences.language} 
                      onChange={(e) => handlePreferenceChange('language', e.target.value)}
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Timezone</label>
                    <select 
                      value={preferences.timezone} 
                      onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                    >
                      <option value="UTC-5">Eastern Time (UTC-5)</option>
                      <option value="UTC-6">Central Time (UTC-6)</option>
                      <option value="UTC-7">Mountain Time (UTC-7)</option>
                      <option value="UTC-8">Pacific Time (UTC-8)</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Currency</label>
                    <select 
                      value={preferences.currency} 
                      onChange={(e) => handlePreferenceChange('currency', e.target.value)}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="CAD">CAD (C$)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Settings</h2>
              
              <div className="setting-group">
                <h3>Notification Channels</h3>
                <div className="toggle-list">
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <label>Email Notifications</label>
                      <p>Receive updates via email</p>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={notifications.email}
                        onChange={() => handleNotificationChange('email')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <label>Push Notifications</label>
                      <p>Browser push notifications</p>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={notifications.push}
                        onChange={() => handleNotificationChange('push')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <label>SMS Notifications</label>
                      <p>Text message alerts</p>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={notifications.sms}
                        onChange={() => handleNotificationChange('sms')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="toggle-item">
                    <div className="toggle-info">
                      <label>Desktop Notifications</label>
                      <p>System desktop alerts</p>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={notifications.desktop}
                        onChange={() => handleNotificationChange('desktop')}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="setting-group">
                <h3>Alert Preferences</h3>
                <div className="form-field">
                  <label>Daily Summary Time</label>
                  <input type="time" defaultValue="09:00" />
                </div>
                <div className="form-field">
                  <label>Low Occupancy Threshold</label>
                  <input type="number" defaultValue="30" min="0" max="100" />
                  <span className="field-help">Alert when occupancy falls below this percentage</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>Security Settings</h2>
              
              <div className="setting-group">
                <h3>Password & Authentication</h3>
                <div className="form-field">
                  <label>Current Password</label>
                  <input type="password" placeholder="Enter current password" />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>New Password</label>
                    <input type="password" placeholder="Enter new password" />
                  </div>
                  <div className="form-field">
                    <label>Confirm Password</label>
                    <input type="password" placeholder="Confirm new password" />
                  </div>
                </div>
                <button className="btn-secondary">Update Password</button>
              </div>

              <div className="setting-group">
                <h3>Two-Factor Authentication</h3>
                <div className="security-status">
                  <div className="status-info">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security to your account</p>
                    <span className="status-badge disabled">Disabled</span>
                  </div>
                  <button className="btn-primary">Enable 2FA</button>
                </div>
              </div>

              <div className="setting-group">
                <h3>Session Management</h3>
                <div className="session-list">
                  <div className="session-item">
                    <div className="session-info">
                      <h4>Current Session</h4>
                      <p>Chrome on macOS • New York, NY</p>
                      <span className="session-time">Active now</span>
                    </div>
                    <span className="current-badge">Current</span>
                  </div>
                  <div className="session-item">
                    <div className="session-info">
                      <h4>Mobile Session</h4>
                      <p>Safari on iOS • New York, NY</p>
                      <span className="session-time">2 hours ago</span>
                    </div>
                    <button className="btn-danger-text">Revoke</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="settings-section">
              <h2>Integrations</h2>
              
              <div className="setting-group">
                <h3>Connected Services</h3>
                <div className="integration-list">
                  <div className="integration-item">
                    <div className="integration-info">
                      <div className="integration-icon">📧</div>
                      <div>
                        <h4>Email Service</h4>
                        <p>SendGrid for email notifications</p>
                      </div>
                    </div>
                    <span className="status-badge connected">Connected</span>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-info">
                      <div className="integration-icon">💳</div>
                      <div>
                        <h4>Payment Gateway</h4>
                        <p>Stripe for payment processing</p>
                      </div>
                    </div>
                    <span className="status-badge connected">Connected</span>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-info">
                      <div className="integration-icon">📊</div>
                      <div>
                        <h4>Analytics</h4>
                        <p>Google Analytics integration</p>
                      </div>
                    </div>
                    <button className="btn-secondary">Connect</button>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-info">
                      <div className="integration-icon">☁️</div>
                      <div>
                        <h4>Cloud Storage</h4>
                        <p>AWS S3 for file storage</p>
                      </div>
                    </div>
                    <button className="btn-secondary">Connect</button>
                  </div>
                </div>
              </div>

              <div className="setting-group">
                <h3>API Settings</h3>
                <div className="api-settings">
                  <div className="form-field">
                    <label>API Key</label>
                    <div className="api-key-field">
                      <input type="text" value="hv_live_••••••••••••••••••••" readOnly />
                      <button className="btn-secondary">Regenerate</button>
                    </div>
                  </div>
                  <div className="form-field">
                    <label>Webhook URL</label>
                    <input type="url" placeholder="https://your-domain.com/webhook" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="settings-footer">
        <button className="btn-secondary">Cancel</button>
        <button className="btn-primary">Save Changes</button>
      </div>
    </div>
  );
};

export default Settings;