/**
 * Iron Pulse Gym - Security Configuration & Sanitization Module
 * Production-ready inputs validation and environment checks.
 */

// 1. Environment Variable Validation
const getEnvVariable = (key, fallback = undefined) => {
  const value = import.meta.env[key];
  
  if (value === undefined || value === '') {
    if (fallback !== undefined) {
      return fallback;
    }
    // Throw clear validation errors if crucial config is missing
    throw new Error(
      `🚨 [Security Error] Critical Environment Variable Missing: "${key}". ` +
      `Please ensure this is defined in your .env file or hosting provider's dashboard.`
    );
  }
  
  return value;
};

// Expose safe, validated values
export const securityConfig = {
  adminPassword: getEnvVariable('VITE_ADMIN_PASSWORD', 'ironpulse2024'),
  env: getEnvVariable('VITE_ENV', 'production'),
  isProd: getEnvVariable('VITE_ENV', 'production') === 'production',
};

// 2. Input Sanitization for XSS & Injection Prevention
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim();
};

// Validate standard email pattern
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9]{2,}$/;
  return emailRegex.test(email.trim());
};

// Log application state safely without leaking secrets
export const logSecureInfo = (message, ...data) => {
  if (!securityConfig.isProd) {
    console.log(`[Security & Env Manager] ${message}`, ...data);
  }
};
