import React from 'react';
import { 
  BarChart3, 
  Target, 
  MessageSquare, 
  Users, 
  Shield, 
  Award, 
  Brain, 
  LineChart, 
  CheckCircle, 
  ArrowRight, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">PerformPro</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
              <a href="#solutions" className="text-gray-600 hover:text-indigo-600 transition-colors">Solutions</a>
              <a href="#pricing" className="text-gray-600 hover:text-indigo-600 transition-colors">Pricing</a>
              <a href="#about" className="text-gray-600 hover:text-indigo-600 transition-colors">About</a>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">
                Get Started
              </button>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-indigo-600 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white pt-2 pb-4 px-4 border-t">
            <div className="flex flex-col space-y-3">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-colors py-2">Features</a>
              <a href="#solutions" className="text-gray-600 hover:text-indigo-600 transition-colors py-2">Solutions</a>
              <a href="#pricing" className="text-gray-600 hover:text-indigo-600 transition-colors py-2">Pricing</a>
              <a href="#about" className="text-gray-600 hover:text-indigo-600 transition-colors py-2">About</a>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors w-full">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block">Transform Your</span>
                <span className="block text-indigo-600">Performance Management</span>
              </h1>
              <p className="mt-6 text-xl text-gray-500 max-w-3xl">
                A comprehensive cloud-based system designed to streamline employee performance reviews, 
                goal setting, and continuous feedback processes.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
                  Get Started
                </button>
                <button className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50 border-indigo-600 md:py-4 md:text-lg md:px-10">
                  Book a Demo
                </button>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <img 
                className="rounded-lg shadow-xl"
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Dashboard preview" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Comprehensive Performance Management
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform offers a complete suite of tools to manage, track, and improve employee performance.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-md">
                <Target className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Goal Setting & OKRs</h3>
              <p className="mt-2 text-gray-600">
                Set and track objectives using the OKR framework with cascading goals from organization to individual level.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-md">
                <MessageSquare className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Real-time Feedback</h3>
              <p className="mt-2 text-gray-600">
                Enable continuous feedback between managers, peers, and employees to foster growth and improvement.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-md">
                <Users className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">360° Reviews</h3>
              <p className="mt-2 text-gray-600">
                Comprehensive review system with customizable templates for annual, quarterly, and 360-degree feedback.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-md">
                <LineChart className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Analytics & Reporting</h3>
              <p className="mt-2 text-gray-600">
                Powerful dashboards and reports to track performance trends, goal completion, and feedback patterns.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-md">
                <Shield className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">Enterprise Security</h3>
              <p className="mt-2 text-gray-600">
                GDPR-compliant with data encryption, row-level security, and regular security audits.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-md">
                <Brain className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">AI-Powered Insights</h3>
              <p className="mt-2 text-gray-600">
                Leverage AI for predictive analytics, sentiment analysis, and personalized learning recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                AI-Powered Performance Management
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Our platform leverages artificial intelligence to provide deeper insights, 
                reduce bias, and enhance the performance management experience.
              </p>
              
              <div className="mt-8 space-y-4">
                <div className="flex">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-900">Predictive Analytics</h3>
                    <p className="mt-1 text-gray-600">Performance insights and career trajectory predictions</p>
                  </div>
                </div>
                
                <div className="flex">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-900">NLP Features</h3>
                    <p className="mt-1 text-gray-600">Sentiment analysis and bias detection in feedback</p>
                  </div>
                </div>
                
                <div className="flex">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-900">Skill Management</h3>
                    <p className="mt-1 text-gray-600">AI-powered skill identification and learning recommendations</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <a href="#" className="text-indigo-600 font-medium flex items-center">
                  Learn more about our AI capabilities
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0">
              <img 
                className="rounded-lg shadow-xl"
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="AI analytics dashboard" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Trusted by Leading Organizations
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              See how companies are transforming their performance management with our platform.
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <img 
                    className="h-12 w-12 rounded-full"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                    alt="Sarah Johnson" 
                  />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Sarah Johnson</h3>
                  <p className="text-gray-600">HR Director, TechCorp</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600">
                "PerformPro has revolutionized how we manage performance reviews. The AI-powered insights have helped us identify high-potential employees and improve retention."
              </p>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <img 
                    className="h-12 w-12 rounded-full"
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                    alt="Michael Chen" 
                  />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Michael Chen</h3>
                  <p className="text-gray-600">CEO, GrowthWave</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600">
                "The OKR framework implementation has aligned our entire organization. We've seen a 30% increase in goal achievement since adopting PerformPro."
              </p>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <img 
                    className="h-12 w-12 rounded-full"
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                    alt="Jessica Martinez" 
                  />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Jessica Martinez</h3>
                  <p className="text-gray-600">People Ops, InnovateCo</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600">
                "The continuous feedback system has transformed our company culture. Employees feel heard and managers have better insights into team performance."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the plan that's right for your organization.
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Starter Plan */}
            <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 flex flex-col">
              <h3 className="text-2xl font-bold text-gray-900">Starter</h3>
              <p className="mt-4 text-gray-600">Perfect for small teams getting started with performance management.</p>
              <div className="mt-6 flex items-baseline">
                <span className="text-5xl font-extrabold text-gray-900">$9</span>
                <span className="ml-1 text-xl text-gray-600">/user/month</span>
              </div>
              
              <ul className="mt-8 space-y-4 flex-grow">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Performance reviews</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Basic goal tracking</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Feedback system</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Up to 50 users</span>
                </li>
              </ul>
              
              <button className="mt-8 w-full bg-white text-indigo-600 border border-indigo-600 font-medium py-3 px-4 rounded-md hover:bg-indigo-50 transition-colors">
                Get Started
              </button>
            </div>
            
            {/* Professional Plan */}
            <div className="bg-indigo-600 rounded-lg shadow-xl p-8 border border-indigo-600 flex flex-col relative">
              <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold text-white">Professional</h3>
              <p className="mt-4 text-indigo-100">Advanced features for growing organizations.</p>
              <div className="mt-6 flex items-baseline">
                <span className="text-5xl font-extrabold text-white">$19</span>
                <span className="ml-1 text-xl text-indigo-100">/user/month</span>
              </div>
              
              <ul className="mt-8 space-y-4 flex-grow">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-indigo-200 flex-shrink-0" />
                  <span className="ml-3 text-white">Everything in Starter</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-indigo-200 flex-shrink-0" />
                  <span className="ml-3 text-white">OKR framework</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-indigo-200 flex-shrink-0" />
                  <span className="ml-3 text-white">360° reviews</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-indigo-200 flex-shrink-0" />
                  <span className="ml-3 text-white">Advanced analytics</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-indigo-200 flex-shrink-0" />
                  <span className="ml-3 text-white">Up to 250 users</span>
                </li>
              </ul>
              
              <button className="mt-8 w-full bg-white text-indigo-600 font-medium py-3 px-4 rounded-md hover:bg-indigo-50 transition-colors">
                Get Started
              </button>
            </div>
            
            {/* Enterprise Plan */}
            <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 flex flex-col">
              <h3 className="text-2xl font-bold text-gray-900">Enterprise</h3>
              <p className="mt-4 text-gray-600">Custom solutions for large organizations with complex needs.</p>
              <div className="mt-6 flex items-baseline">
                <span className="text-5xl font-extrabold text-gray-900">$29</span>
                <span className="ml-1 text-xl text-gray-600">/user/month</span>
              </div>
              
              <ul className="mt-8 space-y-4 flex-grow">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Everything in Professional</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">AI-powered insights</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Custom integrations</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Dedicated support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="ml-3 text-gray-600">Unlimited users</span>
                </li>
              </ul>
              
              <button className="mt-8 w-full bg-white text-indigo-600 border border-indigo-600 font-medium py-3 px-4 rounded-md hover:bg-indigo-50 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to transform your performance management?
          </h2>
          <p className="mt-4 text-xl text-indigo-100 max-w-2xl mx-auto">
            Join thousands of companies already using PerformPro to drive employee engagement and performance.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-col sm:flex-row">
            <button className="bg-white text-indigo-700 px-8 py-3 rounded-md font-medium hover:bg-indigo-50 transition-colors">
              Get Started Free
            </button>
            <button className="bg-transparent text-white border border-white px-8 py-3 rounded-md font-medium hover:bg-indigo-600 transition-colors">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Updates</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Guides</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">GDPR</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-indigo-400" />
              <span className="ml-2 text-xl font-bold">PerformPro</span>
            </div>
            <p className="mt-4 md:mt-0 text-gray-400">
              &copy; 2025 PerformPro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;