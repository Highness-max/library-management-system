import { useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

export default function SpaceBookingPage() {
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In Week 5, this will POST to the backend
    setTimeout(() => setSubmitted(true), 500);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-blue-600 p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Book a Study Space</h1>
          <p className="text-blue-100">Reserve a quiet spot for your next deep work session.</p>
        </div>
        
        <div className="p-8">
          {submitted ? (
            <div className="text-center py-12">
              <div className="bg-green-100 text-green-700 p-4 rounded-lg inline-block font-medium mb-4">Booking Request Submitted!</div>
              <p className="text-gray-600">Check back next week for admin approval functionality.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Space</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <select required name="spaceId" value={form.spaceId} onChange={handleChange} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">Choose a room...</option>
                    <option value="1">Quiet Study Room A (6 seats)</option>
                    <option value="2">Group Discussion Pod B (10 seats)</option>
                    <option value="3">Silent Reading Room (1 seat)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input required type="date" name="date" value={form.date} onChange={handleChange} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input required type="time" name="startTime" value={form.startTime} onChange={handleChange} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input required type="time" name="endTime" value={form.endTime} onChange={handleChange} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md mt-4">
                Request Booking
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}