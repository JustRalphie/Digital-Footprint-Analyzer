import { useState } from 'react';
import './App.css';

function App() {
  // State for inputs
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [scanType, setScanType] = useState('full');
  const [loading, setLoading] = useState(false);
  
  // State for results
  const [scanResults, setScanResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState('');
  
  // Handle analysis
  const handleAnalyze = async () => {
    if (!email && !username) {
      setError('Please provide at least an email or username');
      return;
    }
    
    setLoading(true);
    setError('');
    setShowResults(false);
    
    try {
      const endpoint = scanType === 'quick' ? '/api/quick-scan' : '/api/analyze';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          username, 
          password: scanType === 'full' ? password : undefined 
        })
      });
      
      if (!response.ok) {
        throw new Error(`Scan failed: ${response.status}`);
      }
      
      const data = await response.json();
      setScanResults(data);
      setShowResults(true);
      
    } catch (err) {
      setError(err.message || 'Failed to analyze. Please try again.');
      console.error('Scan error:', err);
    } finally {
      setLoading(false);
    }
  };
  
  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };
  
  // Get platform icon
  const getPlatformIcon = (platform) => {
    const icons = {
      'GitHub': '🔗',
      'Twitter': '🐦',
      'Instagram': '📷',
      'Reddit': '👤',
      'Facebook': '📘',
      'LinkedIn': '💼',
      'YouTube': '▶️',
      'TikTok': '🎵'
    };
    return icons[platform] || '🌐';
  };
  
  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1 className="main-title">Digital Footprint Analyzer</h1>
        <p className="subtitle">Find your digital breadcrumbs across the internet</p>
      </header>
      
      {/* Main Content */}
      <main className="main-content">
        {/* Scanner Card */}
        <div className="scanner-card">
          <div className="input-group">
            <div className="input-field">
              <label>
                Email Address
                <span className="hint-text">Used to check data breaches</span>
              </label>
              <input
                type="email"
                className="input"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>
            
            <div className="input-field">
              <label>
                Username
                <span className="hint-text">Used to find social profiles</span>
              </label>
              <input
                type="text"
                className="input"
                placeholder="your_username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
              />
            </div>
            
            {scanType === 'full' && (
              <div className="input-field">
                <label>
                  Password (optional - for breach check)
                  <span className="hint-text">Never stored, only checked against breaches</span>
                </label>
                <input
                  type="password"
                  className="input"
                  placeholder="Enter a password to check"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            )}
          </div>
          
          {/* Scan Type Selection */}
          <div className="button-group">
            <button
              className={`scan-type-btn ${scanType === 'quick' ? 'active' : ''}`}
              onClick={() => setScanType('quick')}
              disabled={loading}
            >
              Quick Scan
            </button>
            <button
              className={`scan-type-btn ${scanType === 'full' ? 'active' : ''}`}
              onClick={() => setScanType('full')}
              disabled={loading}
            >
              Full Analysis
            </button>
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="password-warning">
              <div className="warning-icon">⚠️</div>
              <div className="warning-content">
                <p className="warning-text">{error}</p>
              </div>
            </div>
          )}
          
          {/* Analyze Button */}
          <button
            className="analyze-btn"
            onClick={handleAnalyze}
            disabled={loading || (!email && !username)}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Scanning Digital Footprint...
              </>
            ) : (
              '🔍 Start Digital Forensics Scan'
            )}
          </button>
        </div>
        
        {/* Info Card */}
        <div className="info-card">
          <h2>Ready to Analyze Your Digital Footprint</h2>
          <p>
            Enter your email or username to discover what information about you exists online.
            We'll scan for data breaches, social profiles, and other digital breadcrumbs.
          </p>
        </div>
        
        {/* Results Display */}
        {showResults && scanResults && (
          <div className="results-panel">
            {/* Results Header */}
            <div className="results-header">
              <h2>📊 Digital Footprint Analysis</h2>
              <div className="scan-info">
                <small>Scan ID: {scanResults.scanId?.substring(0, 12)}...</small>
                <br />
                <small>Completed: {formatDate(scanResults.timestamp)}</small>
              </div>
            </div>
            
            {/* Risk Meter */}
            <div className="risk-meter">
              <div className="risk-label">
                <span className="risk-level">{scanResults.riskAnalysis?.level} Risk</span>
                <span className="risk-score">{scanResults.riskAnalysis?.score}/100</span>
              </div>
              <div className="data-bar-container">
                <div 
                  className="data-bar" 
                  style={{ width: `${scanResults.riskAnalysis?.score}%` }}
                ></div>
              </div>
            </div>
            
            {/* Findings Grid */}
            <div className="findings-grid">
              <div className="finding-card breaches">
                <h3>Data Breaches</h3>
                <div className="count">{scanResults.findings?.breaches?.count || 0}</div>
                <p>Accounts compromised</p>
              </div>
              
              <div className="finding-card profiles">
                <h3>Social Profiles</h3>
                <div className="count">{scanResults.findings?.socialProfiles?.count || 0}</div>
                <p>Online identities found</p>
              </div>
              
              <div className="finding-card exposure">
                <h3>Exposure Index</h3>
                <div className="count">{scanResults.statistics?.exposureIndex || 0}</div>
                <p>Digital footprint size</p>
              </div>
              
              <div className="finding-card privacy">
                <h3>Privacy Score</h3>
                <div className="count">{scanResults.statistics?.privacyScore || 100}</div>
                <p>Out of 100</p>
              </div>
            </div>
            
            {/* Password Warning (if exposed) */}
            {scanResults.findings?.password?.exposed && (
              <div className="password-warning">
                <div className="warning-icon">🚨</div>
                <div className="warning-content">
                  <h3>CRITICAL: Password Compromised!</h3>
                  <p>{scanResults.findings.password.message}</p>
                  <p className="mt-2">
                    <strong>Action Required:</strong> Immediately change this password everywhere it's used.
                  </p>
                </div>
              </div>
            )}
            
            {/* Breaches Found */}
            {scanResults.findings?.breaches?.count > 0 && (
              <div className="details-section">
                <h3 className="section-title">📄 Data Breaches Found</h3>
                <div className="breach-list">
                  {scanResults.findings.breaches.list.map((breach, index) => (
                    <div key={index} className="breach-item">
                      <div className="breach-header">
                        <span className="breach-name">{breach.name}</span>
                        <span className="breach-date">{breach.date}</span>
                      </div>
                      <div className="breach-details">
                        <p>{breach.description}</p>
                        <p><strong>Records:</strong> {breach.records}</p>
                        <span className={`severity-badge ${breach.severity?.toLowerCase()}`}>
                          {breach.severity} Severity
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Social Profiles */}
            {scanResults.findings?.socialProfiles?.count > 0 && (
              <div className="details-section">
                <h3 className="section-title">🌐 Social Media Profiles</h3>
                <div className="profile-list">
                  {scanResults.findings.socialProfiles.list.map((profile, index) => (
                    <div key={index} className="profile-item">
                      <div className="profile-icon">
                        {getPlatformIcon(profile.platform)}
                      </div>
                      <div className="profile-info">
                        <div className="profile-name">{profile.platform}</div>
                        <a 
                          href={profile.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="profile-url"
                        >
                          {profile.url}
                        </a>
                      </div>
                      <div className="profile-status">✓ Profile Found</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Online Mentions */}
            {scanResults.findings?.onlineMentions?.count > 0 && (
              <div className="details-section">
                <h3 className="section-title">🔍 Online Mentions</h3>
                <div className="mention-list">
                  {scanResults.findings.onlineMentions.list.map((mention, index) => (
                    <div key={index} className="mention-item">
                      <div className="mention-header">
                        <span className="mention-title">{mention.title}</span>
                        <span className="mention-date">{formatDate(mention.date)}</span>
                      </div>
                      <div className="breach-details">
                        <p>{mention.snippet}</p>
                        <p><strong>Source:</strong> {mention.source}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Recommendations */}
            {scanResults.recommendations && scanResults.recommendations.length > 0 && (
              <div className="details-section">
                <h3 className="section-title">🛡️ Security Recommendations</h3>
                <div className="recommendations-list">
                  {scanResults.recommendations.map((rec, index) => (
                    <div key={index} className={`recommendation-item ${rec.priority}`}>
                      <div className="recommendation-header">
                        <span className="recommendation-title">{rec.title}</span>
                        <span className={`priority-badge ${rec.priority}`}>
                          {rec.priority.toUpperCase()}
                        </span>
                      </div>
                      <div className="recommendation-description">
                        {rec.description}
                      </div>
                      <div className="recommendation-action">
                        <strong>Action:</strong> {rec.action}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Statistics */}
            <div className="details-section">
              <h3 className="section-title">📈 Analysis Statistics</h3>
              <div className="findings-grid">
                <div className="finding-card">
                  <h3>Total Data Points</h3>
                  <div className="count">{scanResults.statistics?.totalDataPoints || 0}</div>
                  <p>Information gathered</p>
                </div>
                
                <div className="finding-card">
                  <h3>Scan Type</h3>
                  <div className="count">{scanType === 'quick' ? 'Quick' : 'Full'}</div>
                  <p>Analysis depth</p>
                </div>
                
                <div className="finding-card">
                  <h3>Risk Factors</h3>
                  <div className="count">{Object.keys(scanResults.riskAnalysis?.factors || {}).length}</div>
                  <p>Evaluated criteria</p>
                </div>
                
                <div className="finding-card">
                  <h3>Recommendations</h3>
                  <div className="count">{scanResults.recommendations?.length || 0}</div>
                  <p>Action items</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-text">
          <p>Digital Footprint Analyzer • OSINT Cybersecurity Tool • Educational Use Only</p>
          <p>All scans are performed ethically using publicly available information</p>
          <p className="mt-2">
            <small>
              Note: This tool demonstrates OSINT techniques. Some features use demo data for educational purposes.
              Real breach data requires API keys from services like Have I Been Pwned.
            </small>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;