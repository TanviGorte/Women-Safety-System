import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { FaRegFileAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Header from '../components/shared/Header';
import { API_URL } from '../utils/utils';

const AnonyMousComplaint = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    description: "",
    location: "",
  });

  const handleChange = (e) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.description || !formData.location) {
      toast.error("All fields are required");
      return setError("All fields are required");
    }
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/complaint/anonymous-complaint`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include',
      });
      const data = await res.json();
      if (res.status === 201) {
        toast.success("Complaint registered successfully");
        setError(null);
      } else {
        setError(data.message);
        toast.error(data.message);
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="flex justify-center py-10">
        <Card className="w-full max-w-xl p-6 shadow-2xl rounded-lg bg-white">
          <CardHeader className="text-center mb-4">
            <CardTitle className="text-3xl font-bold text-teal-600">
              Register Complaint Anonymously
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Label htmlFor="description" className="block text-sm font-semibold text-gray-700 flex items-center">
                <FaRegFileAlt className="w-5 h-5 text-teal-500 mr-1" />
                Description
              </Label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full h-24 p-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300 bg-white"
                placeholder="Describe your complaint"
                required
              />

              <Label htmlFor="location" className="block text-sm font-semibold text-gray-700 flex items-center">
                <FaMapMarkerAlt className="w-5 h-5 text-teal-500 mr-1" />
                Location
              </Label>
              <Input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300 bg-white"
                placeholder="Enter location"
                required
              />

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
              >
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AnonyMousComplaint;
