
import React from 'react';
import ResponsiveContainer from '../components/ResponsiveContainer';
import BookingForm from '../components/BookingForm';
import { Mail, Globe, Clock } from 'lucide-react';

const Booking: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h1 className="text-5xl md:text-7xl font-black font-serif italic mb-8 uppercase">BOOKING</h1>
            <p className="text-xl text-gray-400 mb-12 font-light">
              For global promoters, festival organizers, and private events. Connect with Akiki Dadi's management to secure a date for your next event.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-accent/50 flex items-center justify-center border border-white/5 flex-shrink-0">
                  <Mail className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">General Inquiries</h4>
                  <p className="text-gray-500">management@akikidadi.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-accent/50 flex items-center justify-center border border-white/5 flex-shrink-0">
                  <Globe className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">European Agent</h4>
                  <p className="text-gray-500">berlin-booking@agency.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-accent/50 flex items-center justify-center border border-white/5 flex-shrink-0">
                  <Clock className="text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Response Time</h4>
                  <p className="text-gray-500">Typical response within 24-48 hours.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <BookingForm />
          </div>
        </div>
      </ResponsiveContainer>
    </div>
  );
};

export default Booking;
