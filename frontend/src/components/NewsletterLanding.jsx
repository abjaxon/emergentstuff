import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Mail, 
  CheckCircle
} from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const NewsletterLanding = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await axios.post(`${API}/newsletter/subscribe`, {
        email: email
      });
      
      setMessage('Asante! Umejisajili kwa mafanikio kwenye newsletter ya SportsLeo!');
      setEmail('');
    } catch (error) {
      console.error('Subscription error:', error);
      setMessage('Kuna tatizo. Tafadhali jaribu tena.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center px-4 relative"
      style={{
        backgroundImage: `url('https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/hv6mo58f_2151952487.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      
      <div className="max-w-md w-full space-y-8 text-center relative z-10">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src="https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/1unqnfeh_SL%201.png" 
            alt="SportsLeo" 
            className="h-20 w-auto mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-white mb-2">
            SportsLeo Newsletter
          </h1>
          <p className="text-gray-200 text-lg">
            Jiunge na wasomaji wetu kupata habari za michezo na ubashiri
          </p>
        </div>

        {/* Signup Form */}
        <div className="bg-white bg-opacity-95 p-8 rounded-lg shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#004534] text-left block">
                <Mail className="inline h-4 w-4 mr-2" />
                Barua Pepe
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ingiza barua pepe yako"
                required
                className="text-center py-3 text-lg border-2 border-[#CACAFC] focus:border-[#004534]"
                disabled={isLoading}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#004534] hover:bg-[#0C6951] text-white py-3 text-lg rounded-full"
              disabled={isLoading}
            >
              <CheckCircle className="mr-2 h-5 w-5" />
              {isLoading ? 'Inajiandikisha...' : 'Jisajili Sasa'}
            </Button>

            {message && (
              <div className={`text-center p-3 rounded ${
                message.includes('mafanikio') 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {message}
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="text-center pt-8">
          <p className="text-sm text-gray-300">
            © 2025 Sportsleo Bongo A Mediapix Limited company
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsletterLanding;