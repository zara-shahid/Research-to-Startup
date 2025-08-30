import './App.css';
import React, { useState, useEffect, useRef } from 'react';
import { Upload, FileText, TrendingUp, BarChart3, DollarSign, Download, Sparkles, ArrowRight, CheckCircle, AlertCircle, RefreshCw, Eye, ExternalLink, Users, Award, Globe, Target, Zap, Brain, Rocket, Star, Clock } from 'lucide-react';

const App = () => {
  const [currentStep, setCurrentStep] = useState('home');
  const [paperContent, setPaperContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisStep, setAnalysisStep] = useState(0);

  const fileInputRef = useRef(null); // Add this line

  const demoExamples = [
    {
      title: "AI-Powered Protein Folding",
      field: "Biotechnology",
      summary: "Novel deep learning approach achieving 95% accuracy in protein structure prediction",
      market: "$50B Drug Discovery",
      icon: "🧬",
      potential: "$100M+ ARR"
    },
    {
      title: "Quantum Error Correction",
      field: "Quantum Computing", 
      summary: "Revolutionary algorithm reducing quantum decoherence by 80%",
      market: "$15B Quantum Tech",
      icon: "⚛️",
      potential: "$50M+ ARR"
    },
    {
      title: "Smart Grid Optimization",
      field: "Energy Tech",
      summary: "AI system reducing energy waste in power grids by 25%",
      market: "$30B Smart Grid",
      icon: "⚡",
      potential: "$75M+ ARR"
    }
  ];

  const analysisSteps = [
    "Parsing research content...",
    "Extracting key findings...",
    "Analyzing commercial potential...",
    "Identifying market opportunities...",
    "Generating business models...",
    "Creating pitch deck...",
    "Finalizing insights..."
  ];

  useEffect(() => {
    let interval;
    if (isProcessing) {
      interval = setInterval(() => {
        setAnalysisStep((prev) => (prev < analysisSteps.length - 1 ? prev + 1 : prev));
      }, 600);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }
    
    if (file) {
      setUploadProgress(0);
      const reader = new FileReader();
      reader.onprogress = (e) => {
        if (e.lengthComputable) {
          const progress = (e.loaded / e.total) * 100;
          setUploadProgress(progress);
        }
      };
      reader.onload = (e) => {
        setPaperContent(e.target.result);
        setError('');
        setUploadProgress(100);
      };
      reader.readAsText(file);
    }
  };

  const handleUploadBoxClick = () => {
    fileInputRef.current.click();
  };

  const loadDemoExample = (example) => {
    setPaperContent(`Title: ${example.title}\n\nField: ${example.field}\n\nAbstract: ${example.summary}\n\nThis is a demo paper for ${example.title}. In a real scenario, this would contain the full research paper content including methodology, results, and conclusions. The AI system would analyze the complete paper to generate business insights and commercialization opportunities.`);
    setCurrentStep('upload');
  };

  const processResearch = async () => {
    if (!paperContent.trim()) {
      setError('Please provide research paper content first!');
      return;
    }

    setIsProcessing(true);
    setCurrentStep('processing');
    setError('');
    setAnalysisStep(0);

    try {
      // TODO: Replace this with actual GPT-5 API call
      await new Promise(resolve => setTimeout(resolve, 4200));
      
      setResults({
        summary: {
          title: "AI-Powered Protein Folding Prediction System",
          abstract: "This research presents a breakthrough deep learning approach for predicting protein structures with unprecedented accuracy, potentially revolutionizing drug discovery and personalized medicine.",
          keyFindings: [
            "Novel transformer architecture reduces computation time by 60%",
            "Achieves 95% accuracy on standard protein folding benchmarks", 
            "Successfully generalizes across different protein families",
            "Enables real-time prediction for proteins up to 1000 amino acids",
            "Open-source implementation available for research community"
          ],
          impact: "Could accelerate drug discovery by 5-10 years and reduce costs by billions",
          technicalAdvantage: "First system to combine attention mechanisms with physics-based constraints",
          marketReadiness: "Technology validated, ready for commercial development",
          confidenceScore: 92
        },
        useCases: [
          {
            title: "PharmaTech Platform",
            description: "Enterprise SaaS platform for pharmaceutical companies to accelerate drug discovery",
            market: "$50B+ pharmaceutical R&D market",
            timeToMarket: "12-18 months",
            revenue: "$10M-100M ARR potential",
            customers: "Big Pharma, Biotech startups, CROs",
            mvp: "Web-based prediction tool with API access",
            riskLevel: "Medium",
            fundingNeeded: "$2-5M Series A"
          },
          {
            title: "Personalized Medicine Service", 
            description: "Clinical-grade protein analysis for personalized treatment recommendations",
            market: "$15B personalized medicine market",
            timeToMarket: "18-24 months",
            revenue: "$5M-50M ARR potential",
            customers: "Hospitals, diagnostic labs, clinicians",
            mvp: "HIPAA-compliant analysis service",
            riskLevel: "High",
            fundingNeeded: "$5-10M Series A"
          },
          {
            title: "Research Tools SaaS",
            description: "Cloud-based protein folding prediction service for researchers worldwide",
            market: "$3B scientific software market", 
            timeToMarket: "6-12 months",
            revenue: "$1M-20M ARR potential",
            customers: "Universities, research institutes, biotech",
            mvp: "Freemium research platform",
            riskLevel: "Low",
            fundingNeeded: "$500K-2M Seed"
          }
        ],
        pitchDeck: [
          { slide: "Problem", content: "Current protein folding prediction takes weeks, costs $100K+ per structure", icon: "❌" },
          { slide: "Solution", content: "AI-powered prediction in minutes with 95% accuracy at $100 per structure", icon: "✅" },
          { slide: "Market Opportunity", content: "$68B total addressable market across drug discovery and research tools", icon: "📈" },
          { slide: "Competitive Advantage", content: "60% faster processing, 35% higher accuracy than competitors", icon: "🏆" },
          { slide: "Business Model", content: "Triple revenue streams: Enterprise SaaS, API usage, licensing deals", icon: "💰" },
          { slide: "Traction", content: "3 pilot customers, 95% accuracy validation, $500K pre-seed interest", icon: "🚀" },
          { slide: "Team", content: "PhD team from top universities with 20+ years combined experience", icon: "👥" },
          { slide: "Financial Projections", content: "$1M revenue Year 1, $10M Year 2, $50M Year 3", icon: "📊" },
          { slide: "Funding", content: "Seeking $2M seed round for 18-month runway to Series A", icon: "💸" }
        ],
        monetization: [
          {
            model: "Enterprise SaaS",
            description: "Annual subscriptions for unlimited predictions with advanced features",
            pricing: "$10K-$100K annually based on company size",
            pros: "Predictable revenue, high customer lifetime value",
            cons: "Longer sales cycles, requires enterprise sales team", 
            timeframe: "6-12 months to first customers",
            revenueProjection: "$5M-50M ARR",
            difficulty: "Medium"
          },
          {
            model: "Pay-per-Prediction API",
            description: "Usage-based pricing for individual protein structure predictions",
            pricing: "$1-$100 per prediction based on complexity",
            pros: "Low barrier to entry, scales with customer success",
            cons: "Unpredictable revenue, high transaction volume needed",
            timeframe: "3-6 months to launch",
            revenueProjection: "$1M-20M ARR",
            difficulty: "Low"
          },
          {
            model: "Licensing & Partnerships",
            description: "White-label solutions and strategic partnerships with pharma giants",
            pricing: "$500K-$5M annual licenses plus revenue sharing",
            pros: "Large contracts, strategic validation, rapid scale",
            cons: "Dependency on partners, long negotiation cycles",
            timeframe: "12-18 months to first deals",
            revenueProjection: "$10M-100M ARR",
            difficulty: "High"
          }
        ]
      });
      
      setIsProcessing(false);
      setCurrentStep('results');
    } catch (error) {
      setError('Failed to process research paper. Please try again.');
      setIsProcessing(false);
      setCurrentStep('upload');
    }
  };

  const handleExportReport = () => {
    if (results) {
      const reportContent = JSON.stringify(results, null, 2);
      const blob = new Blob([reportContent], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'business_intelligence_report.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const renderHomePage = () => (
    <div className="position-relative overflow-hidden vh-100 d-flex align-items-center py-5" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'}}></div>
      
      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-8 animate-fade-in-up">
            <div className="d-flex align-items-center mb-3 animate-fade-in" style={{animationDelay: '0.5s'}}>
              <div className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold">
                <Sparkles className="me-2" size={16} />
                Powered by GPT-5 
              </div>
              <div className="badge bg-success-subtle text-success ms-2 px-2 py-1 rounded-pill animate-pulse-slow">
                <div className="d-flex align-items-center">
                  <div className="bg-success rounded-circle me-1" style={{width: '6px', height: '6px'}}></div>
                  Live
                </div>
              </div>
            </div>
            
            <h1 className="display-4 fw-bold text-white mb-3 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              Turn Research Into
              <span className="text-warning d-block">Profitable Startups</span>
            </h1>
            
            <p className="lead text-white mb-5 mt-4 opacity-90 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              Transform any academic research paper into actionable business insights, startup opportunities, and investor-ready pitch decks in under 60 seconds.
            </p>
            
            <div className="d-flex flex-wrap gap-2 mb-4 animate-fade-in-up" style={{animationDelay: '0.9s'}}>
              <button 
                className="btn btn-warning btn-lg px-4 py-2 fw-bold"
                onClick={() => setCurrentStep('upload')}
                style={{borderRadius: '50px', minWidth: '180px'}}
              >
                <Sparkles className="me-2" size={18} />
                Start Analysis
                <ArrowRight className="ms-2" size={18} />
              </button>
              <button 
                className="btn btn-outline-light btn-lg px-4 py-2"
                onClick={() => setCurrentStep('demo')}
                style={{borderRadius: '50px', minWidth: '180px'}}
              >
                <Eye className="me-2" size={18} />
                View Examples
              </button>
            </div>
            
            <div className="row text-center mt-3 animate-fade-in" style={{animationDelay: '1.2s'}}>
              <div className="col-4">
                <div className="h2 fw-bold text-warning mb-1">95%</div>
                <small className="text-white opacity-75 fw-medium">Success Rate</small>
              </div>
              <div className="col-4">
                <div className="h2 fw-bold text-warning mb-1">30s</div>
                <small className="text-white opacity-75 fw-medium">Analysis Time</small>
              </div>
              <div className="col-4">
                <div className="h2 fw-bold text-warning mb-1">$68B</div>
                <small className="text-white opacity-75 fw-medium">Market Size</small>
              </div>
            </div>
          </div>
          
          <div className="col-lg-6 animate-fade-in" style={{animationDelay: '1.2s'}}>
            <div className="position-relative">
              <div className="card border-0 shadow-lg" style={{background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)'}}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <Brain className="text-primary me-3 feature-icon" size={32} />
                    <h5 className="mb-0 text-dark fw-bold">AI-Powered Analysis</h5>
                  </div>
                  
                  <div className="row g-2">
                    <div className="col-6">
                      <div className="d-flex align-items-center p-3 rounded-3 bg-primary-subtle hover-card">
                        <FileText className="text-primary me-3 feature-icon" size={24} />
                        <div>
                          <div className="fw-bold text-primary">Summary</div>
                          <small className="text-muted">Plain English</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="d-flex align-items-center p-3 rounded-3 bg-success-subtle hover-card">
                        <Target className="text-success me-3 feature-icon" size={24} />
                        <div>
                          <div className="fw-bold text-success">Opportunities</div>
                          <small className="text-muted">Market Analysis</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="d-flex align-items-center p-3 rounded-3 bg-info-subtle hover-card">
                        <BarChart3 className="text-info me-3 feature-icon" size={24} />
                        <div>
                          <div className="fw-bold text-info">Pitch Deck</div>
                          <small className="text-muted">Investor Ready</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="d-flex align-items-center p-3 rounded-3 bg-warning-subtle hover-card">
                        <DollarSign className="text-warning me-3 feature-icon" size={24} />
                        <div>
                          <div className="fw-bold text-warning">Revenue</div>
                          <small className="text-muted">Business Models</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="position-absolute top-0 end-0 translate-middle animate-fade-in-down" style={{animationDelay: '1.5s'}}>
                <div className="bg-success rounded-circle p-2 shadow">
                  <Zap className="text-white" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDemoPage = () => (
    <div className="bg-light min-vh-100 py-5 animate-fade-in">
      <div className="container">
        <div className="text-center mb-5 animate-fade-in-up">
          <div className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
            <Star className="me-2" size={16} />
            Success Stories
          </div>
          <h2 className="display-4 fw-bold text-dark mb-3">Research Transformed</h2>
          <p className="lead text-muted">See how academic papers become million-dollar opportunities</p>
        </div>

        <div className="row g-4 mb-5">
          {demoExamples.map((example, index) => (
            <div key={index} className="col-lg-4">
              <div className="card h-100 border-0 shadow-lg position-relative overflow-hidden hover-card animate-fade-in-up" style={{animationDelay: `${index * 0.2 + 0.5}s`}}>
                <div className="position-absolute top-0 start-0 w-100 h-2 bg-primary"></div>
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">{example.field}</span>
                      <div className="fs-1 my-2">{example.icon}</div>
                    </div>
                    <div className="text-end">
                      <Award className="text-warning mb-2" size={20} />
                      <div className="badge bg-success text-white">{example.potential}</div>
                    </div>
                  </div>
                  
                  <h5 className="card-title text-dark mb-3 fw-bold">{example.title}</h5>
                  <p className="card-text text-muted mb-4">{example.summary}</p>
                  
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <small className="text-muted d-block">Market Size</small>
                      <strong className="text-success">{example.market}</strong>
                    </div>
                    <button 
                      className="btn btn-primary px-4"
                      onClick={() => loadDemoExample(example)}
                      style={{borderRadius: '25px'}}
                    >
                      <Rocket className="me-2" size={16} />
                      Try Demo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in-up" style={{animationDelay: '1.2s'}}>
          <button 
            className="btn btn-primary btn-lg me-3 px-5"
            onClick={() => setCurrentStep('upload')}
            style={{borderRadius: '50px'}}
          >
            <Upload className="me-2" size={20} />
            Upload Your Research
          </button>
          <button 
            className="btn btn-outline-secondary btn-lg px-5"
            onClick={() => setCurrentStep('home')}
            style={{borderRadius: '50px'}}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );

  const renderUploadStep = () => (
    <div className="bg-light min-vh-100 py-5 animate-fade-in">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="text-center mb-5 animate-fade-in-up">
              <div className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
                <Upload className="me-2" size={16} />
                Step 1 of 2
              </div>
              <h2 className="display-4 fw-bold text-dark mb-3">Upload Research Paper</h2>
              <p className="lead text-muted">Transform your research into business opportunities in seconds</p>
            </div>

            {error && (
              <div className="alert alert-danger d-flex align-items-center mb-4 border-0 shadow-sm animate-fade-in">
                <AlertCircle className="me-2" size={20} />
                <div>
                  <strong>Error:</strong> {error}
                </div>
              </div>
            )}

            <div className="card shadow-lg border-0 mb-5 animate-fade-in-up">
              <div className="card-body p-5">
                <div className="row g-5">
                  <div className="col-md-6">
                    <div className="text-center mb-4">
                      <div className="bg-primary-subtle rounded-circle p-3 d-inline-flex mb-3">
                        <Upload className="text-primary" size={32} />
                      </div>
                      <h5 className="fw-bold">Upload File</h5>
                      <p className="text-muted">Drag & drop or click to browse</p>
                    </div>
                    
                    <div className="border-2 border-dashed border-primary rounded-4 p-4 text-center position-relative upload-zone" 
                          style={{background: 'linear-gradient(45deg, #f8f9ff, #fff)', minHeight: '200px', cursor: 'pointer'}}
                          onClick={handleUploadBoxClick} // Add this line
                    >
                      <input
                        type="file"
                        ref={fileInputRef} // Add this line
                        className="form-control position-absolute top-0 start-0 w-100 h-100 opacity-0"
                        accept=".pdf,.txt,.doc,.docx"
                        onChange={handleFileUpload}
                      />
                      <div className="d-flex flex-column align-items-center justify-content-center h-100">
                        <FileText className="text-primary mb-3" size={48} />
                        <div className="fw-bold text-dark mb-2">Choose your research paper</div>
                        <small className="text-muted">PDF, TXT, DOC, DOCX (Max 10MB)</small>
                        {uploadProgress > 0 && uploadProgress < 100 && (
                          <div className="progress mt-3 w-75">
                            <div className="progress-bar" style={{width: `${uploadProgress}%`}}></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="text-center mb-4">
                      <div className="bg-success-subtle rounded-circle p-3 d-inline-flex mb-3">
                        <FileText className="text-success" size={32} />
                      </div>
                      <h5 className="fw-bold">Paste Content</h5>
                      <p className="text-muted">Copy and paste your paper content</p>
                    </div>
                    
                    <textarea
                      className="form-control border-2 rounded-4"
                      rows="8"
                      placeholder="Paste your research paper abstract, full text, or key sections here..."
                      value={paperContent}
                      onChange={(e) => {
                        setPaperContent(e.target.value);
                        setError('');
                      }}
                      style={{minHeight: '200px', resize: 'vertical'}}
                    />
                    
                    <div className="d-flex justify-content-between mt-3">
                      <small className="text-muted">
                        <Clock className="me-1" size={14} />
                        {paperContent.length} characters
                      </small>
                      <small className={paperContent.length >= 100 ? 'text-success' : 'text-warning'}>
                        {paperContent.length >= 100 ? '✓' : '⚠️'} Min. 100 chars recommended
                      </small>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-5 pt-4 border-top">
                  <button
                    className="btn btn-primary btn-lg px-5 me-3"
                    onClick={processResearch}
                    disabled={!paperContent.trim() || paperContent.length < 100}
                    style={{borderRadius: '50px', minWidth: '200px'}}
                  >
                    <Brain className="me-2" size={20} />
                    Analyze with AI
                    <ArrowRight className="ms-2" size={18} />
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-lg px-5 me-3"
                    onClick={() => setCurrentStep('demo')}
                    style={{borderRadius: '50px'}}
                  >
                    Back to Demos
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-lg px-5"
                    onClick={() => setCurrentStep('home')}
                    style={{borderRadius: '50px'}}
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            </div>

            <div className="row g-4 text-center">
              <div className="col-md-3 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                <div className="p-3">
                  <div className="bg-primary-subtle rounded-circle p-3 d-inline-flex mb-3">
                    <FileText className="text-primary" size={24} />
                  </div>
                  <h6 className="fw-bold">Plain Language Summary</h6>
                  <small className="text-muted">Simplified explanation for non-experts and investors</small>
                </div>
              </div>
              <div className="col-md-3 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                <div className="p-3">
                  <div className="bg-success-subtle rounded-circle p-3 d-inline-flex mb-3">
                    <TrendingUp className="text-success" size={24} />
                  </div>
                  <h6 className="fw-bold">Startup Opportunities</h6>
                  <small className="text-muted">Viable business use cases with market analysis</small>
                </div>
              </div>
              <div className="col-md-3 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
                <div className="p-3">
                  <div className="bg-info-subtle rounded-circle p-3 d-inline-flex mb-3">
                    <BarChart3 className="text-info" size={24} />
                  </div>
                  <h6 className="fw-bold">Investor Pitch Deck</h6>
                  <small className="text-muted">Ready-to-use presentation structure</small>
                </div>
              </div>
              <div className="col-md-3 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
                <div className="p-3">
                  <div className="bg-warning-subtle rounded-circle p-3 d-inline-flex mb-3">
                    <DollarSign className="text-warning" size={24} />
                  </div>
                  <h6 className="fw-bold">Revenue Models</h6>
                  <small className="text-muted">Multiple monetization strategies</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="d-flex align-items-center justify-content-center min-vh-100 animate-fade-in" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow-lg border-0" style={{background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)'}}>
              <div className="card-body p-5 text-center">
                <div className="mb-4">
                  <div className="spinner-border text-primary mb-4 spin" style={{width: '4rem', height: '4rem'}} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-3">GPT-5 is analyzing your research...</h3>
                  <p className="text-muted mb-4">Our AI is performing deep analysis to unlock business potential</p>
                </div>
                
                <div className="progress mb-4" style={{height: '12px', borderRadius: '10px'}}>
                  <div 
                    className="progress-bar bg-gradient progress-bar-striped progress-bar-animated" 
                    style={{
                      width: `${((analysisStep + 1) / analysisSteps.length) * 100}%`,
                      background: 'linear-gradient(45deg, #667eea, #764ba2)'
                    }}
                  ></div>
                </div>
                
                <div className="mb-4">
                  <div className="fw-bold text-primary mb-2">
                    {analysisSteps[analysisStep]}
                  </div>
                  <small className="text-muted">
                    Step {analysisStep + 1} of {analysisSteps.length}
                  </small>
                </div>
                
                <div className="row g-3 text-start">
                  {analysisSteps.map((step, index) => (
                    <div key={index} className="col-12 animate-fade-in-up" style={{animationDelay: `${index * 0.15 + 0.5}s`}}>
                      <div className="d-flex align-items-center">
                        {index < analysisStep ? (
                          <CheckCircle className="text-success me-3 flex-shrink-0" size={20} />
                        ) : index === analysisStep ? (
                          <div className="spinner-border spinner-border-sm text-primary me-3 flex-shrink-0" role="status"></div>
                        ) : (
                          <div className="bg-light rounded-circle me-3 flex-shrink-0" style={{width: '20px', height: '20px'}}></div>
                        )}
                        <span className={index <= analysisStep ? 'text-dark fw-medium' : 'text-muted'}>{step}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-3 border-top">
                  <small className="text-muted">
                    <Clock className="me-1" size={14} />
                    Usually takes 30-60 seconds
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResultsStep = () => (
    <div className="bg-light min-vh-100 py-4 animate-fade-in">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 animate-fade-in-up">
          <div>
            <div className="badge bg-success-subtle text-success px-3 py-2 rounded-pill mb-2">
              <CheckCircle className="me-2" size={16} />
              Analysis Complete
            </div>
            <h2 className="fw-bold text-dark mb-1">Business Intelligence Report</h2>
            <p className="text-muted mb-0">AI-powered insights for your research commercialization</p>
          </div>
          <div>
            <button className="btn btn-outline-secondary me-2" onClick={() => setCurrentStep('upload')}>
              <Upload className="me-2" size={16} />
              New Analysis
            </button>
            <button className="btn btn-primary" onClick={handleExportReport}>
              <Download className="me-2" size={16} />
              Export Report
            </button>
          </div>
        </div>

        {results && (
          <div className="row mb-4 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="col-lg-3 col-6">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body p-3 text-center">
                  <div className="display-6 fw-bold text-success mb-1">{results.summary.confidenceScore}%</div>
                  <small className="text-muted">Confidence Score</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body p-3 text-center">
                  <div className="display-6 fw-bold text-info mb-1">{results.useCases.length}</div>
                  <small className="text-muted">Business Models</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body p-3 text-center">
                  <div className="display-6 fw-bold text-warning mb-1">{results.pitchDeck.length}</div>
                  <small className="text-muted">Pitch Slides</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body p-3 text-center">
                  <div className="display-6 fw-bold text-primary mb-1">$68B</div>
                  <small className="text-muted">Market Size</small>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="card border-0 shadow-sm mb-4 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <div className="card-body p-4">
            <ul className="nav nav-pills nav-fill">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'summary' ? 'active' : ''}`}
                  onClick={() => setActiveTab('summary')}
                  style={{borderRadius: '25px'}}
                >
                  <FileText className="me-2" size={16} />
                  Executive Summary
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'usecases' ? 'active' : ''}`}
                  onClick={() => setActiveTab('usecases')}
                  style={{borderRadius: '25px'}}
                >
                  <TrendingUp className="me-2" size={16} />
                  Business Opportunities
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'pitch' ? 'active' : ''}`}
                  onClick={() => setActiveTab('pitch')}
                  style={{borderRadius: '25px'}}
                >
                  <BarChart3 className="me-2" size={16} />
                  Investor Pitch
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'monetization' ? 'active' : ''}`}
                  onClick={() => setActiveTab('monetization')}
                  style={{borderRadius: '25px'}}
                >
                  <DollarSign className="me-2" size={16} />
                  Revenue Models
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="tab-content animate-fade-in">
          {activeTab === 'summary' && (
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <div className="row">
                  <div className="col-lg-8 animate-fade-in-up">
                    <div className="d-flex align-items-center mb-4">
                      <div className="bg-primary-subtle rounded-circle p-3 me-3">
                        <Brain className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="text-primary mb-1">{results.summary.title}</h3>
                        <small className="text-muted">Research Analysis</small>
                      </div>
                    </div>
                    
                    <p className="lead text-dark mb-4">{results.summary.abstract}</p>
                    
                    <h5 className="fw-bold mb-3">
                      <span className="me-2">🔬</span>
                      Key Scientific Findings
                    </h5>
                    <div className="row g-3">
                      {results.summary.keyFindings.map((finding, index) => (
                        <div key={index} className="col-12 animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                          <div className="card bg-light border-0">
                            <div className="card-body p-3">
                              <div className="d-flex align-items-start">
                                <CheckCircle className="text-success me-3 mt-1 flex-shrink-0" size={16} />
                                <span className="text-dark">{finding}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="col-lg-4 animate-fade-in" style={{animationDelay: '0.6s'}}>
                    <div className="card bg-primary-subtle border-0">
                      <div className="card-body p-4">
                        <h6 className="fw-bold text-primary mb-4 d-flex align-items-center">
                          <BarChart3 className="me-2" size={20} />
                          Impact Analysis
                        </h6>
                        
                        <div className="mb-4">
                          <small className="text-muted d-block mb-1">Potential Market Impact</small>
                          <div className="fw-bold text-success">{results.summary.impact}</div>
                        </div>
                        
                        <div className="mb-4">
                          <small className="text-muted d-block mb-1">Technical Advantage</small>
                          <div className="fw-bold text-info">{results.summary.technicalAdvantage}</div>
                        </div>
                        
                        <div className="mb-4">
                          <small className="text-muted d-block mb-1">Market Readiness</small>
                          <span className="badge bg-success px-3 py-2">{results.summary.marketReadiness}</span>
                        </div>

                        <div className="mb-4">
                          <small className="text-muted d-block mb-1">AI Confidence Score</small>
                          <div className="progress" style={{height: '8px'}}>
                            <div className="progress-bar bg-success" style={{width: `${results.summary.confidenceScore}%`}}></div>
                          </div>
                          <div className="d-flex justify-content-between mt-1">
                            <small className="text-muted">Confidence</small>
                            <small className="fw-bold text-success">{results.summary.confidenceScore}%</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'usecases' && (
            <div className="row g-4">
              {results.useCases.map((useCase, index) => (
                <div key={index} className="col-lg-4">
                  <div className="card h-100 border-0 shadow-sm position-relative hover-card animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="position-absolute top-0 start-0 w-100 h-1 bg-primary"></div>
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
                          Opportunity #{index + 1}
                        </span>
                        <div className="d-flex align-items-center">
                          <span className={`badge ${useCase.riskLevel === 'Low' ? 'bg-success' : useCase.riskLevel === 'Medium' ? 'bg-warning' : 'bg-danger'} me-2`}>
                            {useCase.riskLevel} Risk
                          </span>
                          <TrendingUp className="text-success" size={20} />
                        </div>
                      </div>
                      
                      <h5 className="card-title text-primary mb-3 fw-bold">{useCase.title}</h5>
                      <p className="card-text text-muted mb-4">{useCase.description}</p>
                      
                      <div className="row g-3 mb-4">
                        <div className="col-12">
                          <small className="text-muted d-block">Target Market</small>
                          <strong className="text-success">{useCase.market}</strong>
                        </div>
                        
                        <div className="col-6">
                          <small className="text-muted d-block">Revenue Potential</small>
                          <strong className="text-warning">{useCase.revenue}</strong>
                        </div>
                        
                        <div className="col-6">
                          <small className="text-muted d-block">Time to Market</small>
                          <span className="badge bg-info-subtle text-info">{useCase.timeToMarket}</span>
                        </div>
                        
                        <div className="col-12">
                          <small className="text-muted d-block">Target Customers</small>
                          <small className="text-dark">{useCase.customers}</small>
                        </div>
                      </div>
                      
                      <div className="border-top pt-3">
                        <div className="row g-2">
                          <div className="col-12">
                            <small className="text-muted d-block mb-1">MVP Strategy</small>
                            <small className="text-dark">{useCase.mvp}</small>
                          </div>
                          <div className="col-12">
                            <small className="text-muted d-block mb-1">Funding Needed</small>
                            <span className="badge bg-secondary">{useCase.fundingNeeded}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'pitch' && (
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h4 className="fw-bold text-primary mb-1 d-flex align-items-center">
                      <Rocket className="me-3" size={28} />
                      Investor Pitch Deck
                    </h4>
                    <p className="text-muted mb-0">Ready-to-use presentation structure</p>
                  </div>
                </div>
                
                <div className="row g-3">
                  {results.pitchDeck.map((slide, index) => (
                    <div key={index} className="col-lg-6">
                      <div className="card bg-light border-0 h-100 hover-card animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                        <div className="card-body p-4">
                          <div className="d-flex align-items-center mb-3">
                            <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '40px', height: '40px', fontSize: '14px', fontWeight: 'bold'}}>
                              {index + 1}
                            </div>
                            <div>
                              <h6 className="fw-bold text-primary mb-0">{slide.slide}</h6>
                              <span className="fs-4">{slide.icon}</span>
                            </div>
                          </div>
                          <p className="text-dark mb-0">{slide.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'monetization' && (
            <div className="row g-4">
              {results.monetization.map((model, index) => (
                <div key={index} className="col-lg-4">
                  <div className="card h-100 border-0 shadow-sm hover-card animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="badge bg-warning-subtle text-warning px-3 py-2 rounded-pill">
                          Model #{index + 1}
                        </span>
                        <div className="d-flex align-items-center">
                          <span className={`badge me-2 ${model.difficulty === 'Low' ? 'bg-success' : model.difficulty === 'Medium' ? 'bg-warning' : 'bg-danger'}`}>
                            {model.difficulty}
                          </span>
                          <DollarSign className="text-warning" size={20} />
                        </div>
                      </div>
                      
                      <h5 className="card-title text-warning mb-3 fw-bold">{model.model}</h5>
                      <p className="card-text text-muted mb-4">{model.description}</p>
                      
                      <div className="mb-3">
                        <small className="text-muted d-block">Pricing Strategy</small>
                        <strong className="text-success">{model.pricing}</strong>
                      </div>
                      
                      <div className="mb-3">
                        <small className="text-muted d-block">Revenue Projection</small>
                        <strong className="text-primary">{model.revenueProjection}</strong>
                      </div>
                      
                      <div className="mb-3">
                        <small className="text-muted d-block">Implementation Timeline</small>
                        <span className="badge bg-info-subtle text-info">{model.timeframe}</span>
                      </div>
                      
                      <div className="row g-3">
                        <div className="col-12">
                          <div className="border rounded-3 p-3 bg-light">
                            <small className="text-muted d-block mb-1">✅ Advantages</small>
                            <small className="text-success">{model.pros}</small>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="border rounded-3 p-3 bg-light">
                            <small className="text-muted d-block mb-1">⚠️ Challenges</small>
                            <small className="text-warning">{model.cons}</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
  
  return (
    <>
      {currentStep === 'home' && renderHomePage()}
      {currentStep === 'demo' && renderDemoPage()}
      {currentStep === 'upload' && renderUploadStep()}
      {currentStep === 'processing' && renderProcessingStep()}
      {currentStep === 'results' && results && renderResultsStep()}
    </>
  );
}

export default App;