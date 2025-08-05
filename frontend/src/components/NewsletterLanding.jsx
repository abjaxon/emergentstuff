import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Mail, 
  CheckCircle,
  User
} from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const NewsletterLanding = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await axios.post(`${API}/newsletter/subscribe`, {
        email: formData.email
      });
      
      setMessage('Asante! Umejisajili kwa mafanikio kwenye newsletter ya SportsLeo!');
      setFormData({ name: '', email: '' });
    } catch (error) {
      console.error('Subscription error:', error);
      setMessage('Kuna tatizo. Tafadhali jaribu tena.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center px-4 relative font-inter"
      style={{
        backgroundImage: `url('https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/hv6mo58f_2151952487.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      
      <div className="max-w-2xl w-full space-y-8 text-center relative z-10">
        {/* Logo */}
        <div className="mb-12">
          <img 
            src="https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/bp9lodkl_SportsleoBongo%20logo.png" 
            alt="SportsLeo Tanzania" 
            className="h-24 w-auto mx-auto mb-8 drop-shadow-2xl"
          />
          
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Habari Moto za Michezo Kutoka Tanzania!
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
            Pata matokeo ya moja kwa moja, habari mpya za wachezaji, na vidokezo vya kubashiri kila wiki – moja kwa moja kwenye barua pepe yako.
          </p>
        </div>

        {/* Secondary Hook */}
        <div className="mb-8">
          <p className="text-lg md:text-xl text-[#FFB703] font-semibold">
            Jiunge na maelfu ya mashabiki wa michezo Tanzania wanaopata habari mpya kila wiki!
          </p>
        </div>

        {/* Content Preview Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 text-left">
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <h3 className="font-semibold text-[#FFB703] mb-2">📰 Ligi Kuu Tanzania</h3>
            <p className="text-sm text-gray-300">Taarifa za Ligi Kuu Tanzania Bara</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <h3 className="font-semibold text-[#FFB703] mb-2">⚽ Vidokezo vya Kubashiri</h3>
            <p className="text-sm text-gray-300">Vidokezo vya Kubashiri Mechi za Wiki Hii</p>
          </div>
          <div className="bg-white bg-opacity-10 p-4 rounded-lg backdrop-blur-sm">
            <h3 className="font-semibold text-[#FFB703] mb-2">🏆 Habari za Timu</h3>
            <p className="text-sm text-gray-300">Habari za Wachezaji wa Simba, Yanga na Azam</p>
          </div>
        </div>

        {/* Signup Form */}
        <div className="bg-white bg-opacity-95 p-8 rounded-2xl shadow-2xl border border-white border-opacity-20">
          <h2 className="text-2xl font-bold text-[#2D6A4F] mb-6">
            Jisajili Sasa Kupata Habari za Kila Wiki!
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#2D6A4F] text-left block font-medium">
                  <User className="inline h-4 w-4 mr-2" />
                  Jina Lako (Hiari)
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ingiza jina lako"
                  className="py-3 text-lg border-2 border-gray-300 focus:border-[#2D6A4F] rounded-lg"
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#2D6A4F] text-left block font-medium">
                  <Mail className="inline h-4 w-4 mr-2" />
                  Barua Pepe *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Ingiza Barua Pepe Yako"
                  required
                  className="py-3 text-lg border-2 border-gray-300 focus:border-[#2D6A4F] rounded-lg"
                  disabled={isLoading}
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#D62828] hover:bg-[#B91C1C] text-white py-4 text-xl font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              disabled={isLoading}
            >
              <CheckCircle className="mr-2 h-6 w-6" />
              {isLoading ? 'Inajiandikisha...' : 'Jiunge Sasa'}
            </Button>

            {message && (
              <div className={`text-center p-4 rounded-lg font-medium ${
                message.includes('mafanikio') 
                  ? 'bg-green-100 text-green-800 border border-green-300' 
                  : 'bg-red-100 text-red-800 border border-red-300'
              }`}>
                {message}
              </div>
            )}
            
            {/* Privacy Notice */}
            <p className="text-sm text-gray-600 text-center mt-4">
              Habari na vidokezo vya kubashiri vinatumwa mara moja kwa wiki. Hakuna matangazo ya kibiashara.
            </p>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center pt-8">
          <p className="text-sm text-gray-400">
            © 2025 Sportsleo Bongo A Mediapix Limited company
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsletterLanding;