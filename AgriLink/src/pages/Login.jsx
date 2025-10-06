// pages/Login.jsx
import { useState } from 'react';

const Login = ({ onClose }) => {
  // State for managing the form mode and selected role
  const [isLogin, setIsLogin] = useState(true); // true for login, false for signup
  const [selectedRole, setSelectedRole] = useState('Farmer'); // Default role

  // State for login form data
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  // State for signup form data
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // Handle login form input changes
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm({
      ...loginForm,
      [name]: value
    });
  };

  // Handle signup form input changes
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupForm({
      ...signupForm,
      [name]: value
    });
  };

  // Handle login submission
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Login successful as ${selectedRole}! Email: ${loginForm.email}`);
    // Clear form after submission
    setLoginForm({ email: '', password: '' });
    // Close modal after successful login
    if (onClose) onClose();
  };

  // Handle signup submission
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    
    // Check if passwords match
    if (signupForm.password !== signupForm.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    alert(`Signup successful as ${selectedRole}! Welcome ${signupForm.name}`);
    // Clear form after submission
    setSignupForm({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    // Close modal after successful signup
    if (onClose) onClose();
  };

  // Close modal directly
  const handleClose = () => {
    console.log('Close button clicked'); // Debug line
    if (onClose) {
      onClose();
    }
  };

  // Close modal when clicking outside
  const handleBackdropClick = (e) => {
    console.log('Backdrop clicked'); // Debug line
    if (e.target === e.currentTarget) {
      if (onClose) {
        onClose();
      }
    }
  };

  // Role options
  const roles = ['Farmer', 'Landowner', 'Customer'];

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        
        {/* Close Button */}
        <div className="flex justify-end pt-4 pr-4">
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-2 rounded-full hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Role Selection Tabs */}
        <div className="flex border-b border-gray-200 px-6">
          {roles.map((role) => (
            <button
              key={role}
              className={`flex-1 py-4 text-sm font-medium transition-colors ${
                selectedRole === role
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setSelectedRole(role)}
            >
              {role}
            </button>
          ))}
        </div>

        {/* Form Content */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
            {isLogin ? 'Login' : 'Sign Up'} as {selectedRole}
          </h2>
          <p className="text-gray-600 text-center text-sm mb-6">
            {isLogin 
              ? 'Enter your credentials to access your account' 
              : 'Create your account to get started'
            }
          </p>

          {isLogin ? (
            // Login Form
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Login as {selectedRole}
              </button>
            </form>
          ) : (
            // Signup Form
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={signupForm.name}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={signupForm.email}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={signupForm.password}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Create a password"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={signupForm.confirmPassword}
                  onChange={handleSignupChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Confirm your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium"
              >
                Sign Up as {selectedRole}
              </button>
            </form>
          )}

          {/* Switch between Login and Signup */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
              >
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;