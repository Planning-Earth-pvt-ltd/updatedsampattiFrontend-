import React, { useState } from 'react';
import axios from 'axios';
import {USER_AUTH,ENDPOINTS} from '../utils/constants';

const ForgotPassword = ({ onClose }: { onClose: () => void }) => {
  const [step, setStep] = useState<'email' | 'otp' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    try {
      await axios.post(USER_AUTH+ENDPOINTS.SEND_OTP, { email });
      setMessage('OTP sent successfully!');
      setError('');
      setStep('otp');
    } catch (err) {
      setError('Failed to send OTP');
      setMessage('');
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const response = await axios.post(USER_AUTH+ENDPOINTS.VERIFY_OTP, { email, otp });
      if (response.data.message === 'OTP verified. You can now reset your password.') {
        setMessage('OTP verified. You can now reset your password.');
        setError('');
        setStep('reset');
      } else {
        setError('Invalid OTP');
        setMessage('');
      }
    } catch (err) {
      setError('Failed to verify OTP');
      setMessage('');
    }
  };

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      setMessage('');
      return;
    }

    try {
      await axios.post(USER_AUTH+ENDPOINTS.UPDATE_PASSWORD, { email, newPassword });
      setMessage('Password updated successfully!');
      setError('');
      setStep('email'); // Reset flow
    } catch (err) {
      setError('Failed to update password');
      setMessage('');
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Reset Password</h2>

        {step === 'email' && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />
            <button
              onClick={handleSendOtp}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
            >
              Send OTP
            </button>
          </>
        )}

        {step === 'otp' && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />
            <button
              onClick={handleVerifyOtp}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
            >
              Verify OTP
            </button>
          </>
        )}

        {step === 'reset' && (
          <>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />
            <button
              onClick={handleUpdatePassword}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 w-full"
            >
              Change Password
            </button>
          </>
        )}

        {message && <p className="text-green-600 text-sm mt-3">{message}</p>}
        {error && <p className="text-red-600 text-sm mt-3">{error}</p>}

        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="text-gray-600 hover:text-black text-sm">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
