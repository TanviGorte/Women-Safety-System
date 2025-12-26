import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { HiUser, HiLockClosed } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signInFailure, signInStart, signInSuccess } from '../redux/user/userSlice';
import { toast } from 'react-toastify';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { API_URL } from '../utils/utils';

const SignIn = () => {
  const { loading } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!credentials.username || !credentials.password) {
      toast.error('Please fill out all fields');
      return dispatch(signInFailure('Please fill out all fields'));
    }

    try {
      dispatch(signInStart());

      const res = await fetch(`${API_URL}/api/auth/user-signin`, {
        credentials: 'include',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(`Welcome back ${data.name}`);
        dispatch(signInSuccess(data));
        navigate('/dashboard');
      } else {
        toast.error(data.message);
        dispatch(signInFailure(data.message));
      }
    } catch (err) {
      toast.error(err.message);
      dispatch(signInFailure(err.message));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-teal-50 via-green-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-6 shadow-xl rounded-xl bg-white">
        <CardHeader className="text-center mb-4">
          <CardTitle className="text-4xl font-extrabold text-[#115E59] drop-shadow-sm">Welcome Back!</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="username" className="block text-sm font-semibold text-gray-700 flex items-center">
                <HiUser className="text-[#115E59] mr-2 text-xl" />
                Username
              </Label>
              <Input
                name="username"
                value={credentials.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
                className="w-full bg-teal-50 border-teal-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#115E59]"
              />
            </div>

            <div>
              <Label htmlFor="password" className="block text-sm font-semibold text-gray-700 flex items-center">
                <HiLockClosed className="text-[#115E59] mr-2 text-xl" />
                Password
              </Label>
              <Input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full bg-teal-50 border-teal-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#115E59]"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#115E59] text-white py-3 rounded-xl font-semibold hover:bg-[#0f4f4b] transition-all duration-300 transform hover:scale-105"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>

            <p className="mt-4 text-center text-gray-600">
              Don’t have an account?{' '}
              <a href="/signup" className="text-[#115E59] hover:underline font-medium">
                Sign Up
              </a>
            </p>
          </form>

          <div className="mt-6 p-4 border-2 border-dashed border-[#c1e3df] rounded-xl bg-[#f0fdfa] shadow-inner">
            <h3 className="text-lg font-bold text-[#115E59]">Admin Credentials</h3>
            <p className="mt-2 text-sm text-gray-700">
              Username: <span className="font-semibold text-[#115E59]">admin_1</span>
            </p>
            <p className="mt-2 text-sm text-gray-700">
              Password: <span className="font-semibold text-[#115E59]">1234</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignIn;
