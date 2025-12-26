import { useState } from 'react';
import { HiUser, HiLockClosed, HiMail, HiPhone, HiHome } from 'react-icons/hi';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { signUpFailure, signUpStart, signUpSuccess } from '../redux/user/userSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { API_URL } from '../utils/utils'; // e.g., https://women-safety-gwwe.onrender.com

const SignUp = () => {
  const { loading } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    phoneNo: '',
    address: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !userDetails.username ||
      !userDetails.name ||
      !userDetails.email ||
      !userDetails.password ||
      !userDetails.phoneNo ||
      !userDetails.address
    ) {
      toast.error('All fields are required');
      return dispatch(signUpFailure('All fields are required'));
    }

    try {
      dispatch(signUpStart());

      const res = await fetch(`${API_URL}/api/auth/user-signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(userDetails),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        toast.error(data.message || 'Signup failed');
        return dispatch(signUpFailure(data.message || 'Signup failed'));
      }

      dispatch(signUpSuccess(data));
      toast.success('Account Created Successfully');
      navigate('/signin');
    } catch (err) {
      toast.error('Something went wrong. Try again.');
      dispatch(signUpFailure(err.message));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0F2F1] to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-6 shadow-lg rounded-lg bg-white border border-[#D1FAE5]">
        <CardHeader className="text-center mb-4">
          <CardTitle className="text-3xl font-bold text-[#115E59]">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField icon={<HiUser />} label="Username" name="username" value={userDetails.username} onChange={handleChange} />
              <FormField icon={<HiUser />} label="Name" name="name" value={userDetails.name} onChange={handleChange} />
              <FormField icon={<HiMail />} label="Email" name="email" type="email" value={userDetails.email} onChange={handleChange} />
              <FormField icon={<HiPhone />} label="Phone Number" name="phoneNo" type="tel" value={userDetails.phoneNo} onChange={handleChange} />
            </div>
            <FormField icon={<HiLockClosed />} label="Password" name="password" type="password" value={userDetails.password} onChange={handleChange} />
            <FormField icon={<HiHome />} label="Address" name="address" value={userDetails.address} onChange={handleChange} />

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#115E59] text-white py-3 rounded-lg font-semibold hover:bg-[#0D4B45] transition-transform duration-200 transform hover:scale-105"
            >
              {loading ? 'Signing Up...' : 'Sign Up'}
            </Button>

            <p className="mt-4 text-center text-gray-600">
              Already have an account?{' '}
              <a href="/signin" className="text-[#115E59] hover:underline font-medium">
                Sign In
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const FormField = ({ label, icon, ...props }) => (
  <div>
    <Label htmlFor={props.name} className="block text-sm font-semibold text-gray-700 mb-1">
      <span className="text-[#115E59] mr-2 text-xl inline-block align-middle">{icon}</span>
      {label}
    </Label>
    <Input
      {...props}
      className="w-full bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#115E59]"
    />
  </div>
);

export default SignUp;
