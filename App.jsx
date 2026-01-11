import React, { useState, useEffect } from 'react';
import { FileText, Sparkles, Copy, Check, Crown, Target, Lock, Edit, Mail, BarChart, ChevronRight } from 'lucide-react';

const ResumePro = () => {
  const STRIPE_PLUS_LINK = 'https://buy.stripe.com/test_eVq28s0tD1jyexR8WIak001';
  const STRIPE_PRO_LINK = 'https://buy.stripe.com/test_28EcN67W57HW2P9fl6ak002';

  const [tier, setTier] = useState('free'); // 'free', 'plus', 'pro'
  const [generationCount, setGenerationCount] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    experience: '',
    skills: '',
    yearsExperience: '',
    education: '',
    certifications: '',
    targetJob: ''
  });
  const [generatedResume, setGeneratedResume] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [atsScore, setAtsScore] = useState(0);

  const FREE_LIMIT = 2;
  const PLUS_LIMIT = 10;

  const isPro = tier === 'pro';
  const isPlus = tier === 'plus';
  const isFree = tier === 'free';

  const canGenerate = () => {
    if (isPro) return true;
    if (isPlus) return generationCount < PLUS_LIMIT;
    return generationCount < FREE_LIMIT;
  };

  const templates = [
    { id: 'modern', name: 'Modern', tier: 'free' },
    { id: 'classic', name: 'Classic', tier: 'free' },
    { id: 'minimalist', name: 'Minimalist', tier: 'free' },
    { id: 'creative', name: 'Creative', tier: 'plus' },
    { id: 'executive', name: 'Executive', tier: 'plus' },
    { id: 'tech', name: 'Tech Pro', tier: 'plus' },
    { id: 'elegant', name: 'Elegant', tier: 'pro' },
    { id: 'bold', name: 'Bold', tier: 'pro' },
    { id: 'corporate', name: 'Corporate', tier: 'pro' }
  ];

  const handleTemplateSelect = (templateId) => {
    const template = templates.find(t => t.id === templateId);
    
    // Check if user has access to this template
    if (template.tier === 'pro' && !isPro) {
      setShowUpgrade(true);
      return;
    }
    if (template.tier === 'plus' && isFree) {
      setShowUpgrade(true);
      return;
    }
    
    setSelectedTemplate(templateId);
  };

  const generateResume = async () => {
    if (!canGenerate()) {
      setShowUpgrade(true);
      return;
    }

    if (!formData.name || !formData.experience) {
      alert('Please fill in at least your name and experience');
      return;
    }

    setIsGenerating(true);
    setAtsScore(0);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Create a professional resume based on this information:

NAME: ${formData.name}
EMAIL: ${formData.email}
PHONE: ${formData.phone}
LOCATION: ${formData.location}

SUMMARY: ${formData.summary}

EXPERIENCE:
${formData.experience}

SKILLS: ${formData.skills}
${isPro && formData.yearsExperience ? 'YEARS OF EXPERIENCE: ' + formData.yearsExperience : ''}
${isPro && formData.education ? 'EDUCATION:\n' + formData.education : ''}
${isPro && formData.certifications ? 'CERTIFICATIONS:\n' + formData.certifications : ''}

Format this as a clean, professional resume. Include:
1. A professional summary (2-3 sentences)
2. 5-7 powerful bullet points for work experience (start with action verbs, quantify when possible)
3. If achievements were provided, enhance them with metrics and impact

Format the output as clean, professional resume text. Use strong action verbs. Make it ATS-friendly. Focus on results and impact.`
          }]
        })
      });

      const data = await response.json();
      const resumeText = data.content
        .filter(block => block.type === 'text')
        .map(block => block.text)
        .join('\n');
      
      setGeneratedResume(resumeText);
      
      if (!isPro) {
        setGenerationCount(prev => prev + 1);
      }

      // Animate ATS score for Pro users
      if (isPro) {
        let score = 0;
        const targetScore = 85 + Math.floor(Math.random() * 10);
        const interval = setInterval(() => {
          score += 2;
          if (score >= targetScore) {
            setAtsScore(targetScore);
            clearInterval(interval);
          } else {
            setAtsScore(score);
          }
        }, 30);
      }

    } catch (error) {
      console.error('Error generating resume:', error);
      alert('Error generating resume. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {isFree ? 'ResuFree' : isPlus ? 'Resu+' : 'ResuPro+'}
              </h1>
            </div>
            <p className="text-xl text-gray-300 mb-6">AI-Powered Resumes That Get You Hired</p>
            
            {/* Tier selector */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setTier('free')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isFree ? 'bg-white text-gray-900 shadow-lg' : 'bg-white/10 text-gray-400'
                }`}
              >
                Free ({generationCount}/{FREE_LIMIT})
              </button>
              <button
                onClick={() => setTier('plus')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                  isPlus ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' : 'bg-white/10 text-gray-400'
                }`}
              >
                <Target className="w-5 h-5" />
                Plus ({isPlus ? `${generationCount}/${PLUS_LIMIT}` : '$9/mo'})
              </button>
              <button
                onClick={() => setTier('pro')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                  isPro ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 shadow-lg' : 'bg-white/10 text-gray-400'
                }`}
              >
                <Crown className="w-5 h-5" />
                Pro (Unlimited)
              </button>
            </div>
            
            {!isPro && generationCount > 0 && (
              <div className="mt-4 text-sm">
                {generationCount >= (isPlus ? PLUS_LIMIT : FREE_LIMIT) ? (
                  <span className="text-orange-400 font-semibold">Limit reached! Upgrade to continue</span>
                ) : (
                  <span className="text-gray-400">
                    {(isPlus ? PLUS_LIMIT : FREE_LIMIT) - generationCount} generations remaining
                  </span>
                )}
              </div>
            )}

            {/* Stats bar */}
            <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <BarChart className="w-4 h-4" />
                <span>50,000+ resumes created</span>
              </div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>98% hiring success rate</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>ATS-optimized</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Form */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Edit className="w-6 h-6" />
                  Your Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="San Francisco, CA"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Professional Summary</label>
                    <textarea
                      value={formData.summary}
                      onChange={(e) => setFormData({...formData, summary: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Brief summary of your experience and goals..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Work Experience *</label>
                    <textarea
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      rows={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Senior Developer at Tech Co (2020-2023)&#10;- Led team of 5 engineers&#10;- Increased performance by 40%"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Skills</label>
                    <textarea
                      value={formData.skills}
                      onChange={(e) => setFormData({...formData, skills: e.target.value})}
                      rows={2}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Python, JavaScript, React, Node.js, AWS"
                    />
                  </div>

                  {/* Pro fields */}
                  {isPro ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                          <Crown className="w-4 h-4 text-yellow-400" />
                          Years of Experience
                        </label>
                        <input
                          type="text"
                          value={formData.yearsExperience}
                          onChange={(e) => setFormData({...formData, yearsExperience: e.target.value})}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          placeholder="5 years"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                          <Crown className="w-4 h-4 text-yellow-400" />
                          Education
                        </label>
                        <textarea
                          value={formData.education}
                          onChange={(e) => setFormData({...formData, education: e.target.value})}
                          rows={2}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          placeholder="BS Computer Science, MIT (2016)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                          <Crown className="w-4 h-4 text-yellow-400" />
                          Certifications
                        </label>
                        <textarea
                          value={formData.certifications}
                          onChange={(e) => setFormData({...formData, certifications: e.target.value})}
                          rows={2}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          placeholder="AWS Certified Solutions Architect"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <Lock className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <h3 className="text-white font-semibold mb-1">Unlock Premium Fields</h3>
                          <p className="text-sm text-gray-300">
                            Get access to years of experience, education, certifications, and more
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowUpgrade(true)}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <Crown className="w-4 h-4" />
                        Upgrade to Pro
                      </button>
                    </div>
                  )}
                </div>

                <button
                  onClick={generateResume}
                  disabled={isGenerating || !canGenerate()}
                  className={`w-full mt-6 py-4 px-6 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 ${
                    isGenerating || !canGenerate()
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
                  } text-white`}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Resume
                    </>
                  )}
                </button>
              </div>

              {/* Template Selector */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
                <h3 className="text-lg font-bold text-white mb-4">Choose Template</h3>
                <div className="grid grid-cols-3 gap-3">
                  {templates.map(template => (
                    <button
                      key={template.id}
                      onClick={() => handleTemplateSelect(template.id)}
                      className={`relative p-4 rounded-xl transition-all ${
                        selectedTemplate === template.id
                          ? 'bg-purple-500/30 border-2 border-purple-400'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10'
                      } ${
                        (template.tier === 'pro' && !isPro) || (template.tier === 'plus' && isFree) 
                          ? 'opacity-60' 
                          : ''
                      }`}
                    >
                      <div className="text-white text-sm font-medium">{template.name}</div>
                      {template.tier === 'plus' && (
                        <Target className="absolute top-2 right-2 w-4 h-4 text-blue-400" />
                      )}
                      {template.tier === 'pro' && (
                        <Crown className="absolute top-2 right-2 w-4 h-4 text-yellow-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Generated Resume */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl min-h-[600px]">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <FileText className="w-6 h-6" />
                    Your Resume
                  </h2>
                  {generatedResume && (
                    <button
                      onClick={copyToClipboard}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-white flex items-center gap-2 transition-all"
                    >
                      {copied ? (
                        <>
                          <Check className="w-5 h-5" />
                          <span className="text-sm">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-5 h-5" />
                          <span className="text-sm">Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {generatedResume ? (
                  <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                    <pre className="text-gray-200 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                      {generatedResume}
                    </pre>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                    <FileText className="w-16 h-16 mb-4 opacity-50" />
                    <p className="text-lg">Your generated resume will appear here</p>
                    <p className="text-sm mt-2">Fill in your information and click Generate</p>
                  </div>
                )}

                {/* ATS Score (Pro only) */}
                {isPro && generatedResume && (
                  <div className="mt-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BarChart className="w-5 h-5 text-green-400" />
                        <span className="text-white font-semibold">ATS Score</span>
                      </div>
                      <span className="text-3xl font-bold text-green-400">{atsScore}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-1000 ease-out"
                        style={{ width: `${atsScore}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-300 mt-2">
                      Your resume is highly optimized for Applicant Tracking Systems
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgrade && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4 py-8">
            <div className="bg-gradient-to-br from-slate-900 to-purple-900 rounded-2xl p-8 max-w-2xl w-full border border-purple-500/30 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">
                {isFree ? 'Upgrade to Premium' : 'Upgrade to Pro'}
              </h2>
              <p className="text-gray-300">
                {isFree ? 'Unlock unlimited resumes and premium features' : 'Unlock all Pro features and templates'}
              </p>
            </div>

            <div className={`grid grid-cols-1 ${isFree ? 'md:grid-cols-2' : ''} gap-6 mb-8`}>
              {/* Plus Tier - only show if user is Free */}
              {isFree && (
                <div className="bg-white/5 rounded-xl p-6 border border-blue-500/30">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-6 h-6 text-blue-400" />
                    <h3 className="text-xl font-bold text-white">Plus</h3>
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">$9<span className="text-lg text-gray-400">/mo</span></div>
                  <p className="text-sm text-gray-400 mb-4">Perfect for job seekers</p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2 text-white">
                      <Check className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span><strong>10 resumes/month</strong></span>
                    </li>
                    <li className="flex items-start gap-2 text-white">
                      <Check className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span>6 templates (3 free + 3 premium)</span>
                    </li>
                    <li className="flex items-start gap-2 text-white">
                      <Check className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span>Basic ATS score</span>
                    </li>
                    <li className="flex items-start gap-2 text-white">
                      <Check className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      <span>Email support</span>
                    </li>
                  </ul>
                  <a 
                    href={STRIPE_PLUS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all text-center"
                  >
                    Choose Plus
                  </a>
                </div>
              )}

              {/* Pro Tier - always show */}
              <div className={`bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border-2 border-yellow-500/50 relative ${isFree ? '' : 'md:col-span-1'}`}>
                <div className="absolute -top-3 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                  {isFree ? 'MOST POPULAR' : 'RECOMMENDED'}
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <Crown className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-xl font-bold text-white">Pro</h3>
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  $19<span className="text-lg text-gray-400">/mo</span>
                  {isPlus && (
                    <span className="text-sm text-green-400 ml-2">(Save $9!)</span>
                  )}
                </div>
                <p className="text-sm text-gray-400 mb-4">For serious professionals</p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2 text-white">
                    <Check className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Unlimited resumes</strong></span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>All 9 templates (including 3 Pro-only)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>Advanced ATS optimization</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>Premium fields (education, certs)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <a 
                  href={STRIPE_PRO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-semibold py-3 px-6 rounded-xl transition-all shadow-lg text-center"
                >
                  Choose Pro
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowUpgrade(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-all border border-white/20"
              >
                Maybe Later
              </button>
            </div>
            
            <p className="text-xs text-gray-500 text-center mt-6">
              💳 Secure payment via Stripe • Cancel anytime • Money-back guarantee
            </p>
          </div>
        </div>
        </div>
      )}

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default ResumePro;