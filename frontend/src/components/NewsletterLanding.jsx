import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Mail, 
  CheckCircle
} from 'lucide-react';

const NewsletterLanding = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    alert('Asante! Umejisajili kwa mafanikio kwenye newsletter ya SportsLeo!');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Logo */}
        <div className="mb-8">
          <img 
            src="https://customer-assets.emergentagent.com/job_leo-newsletter/artifacts/1unqnfeh_SL%201.png" 
            alt="SportsLeo" 
            className="h-20 w-auto mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-[#004534] mb-2">
            SportsLeo Newsletter
          </h1>
          <p className="text-[#0C6951] text-lg">
            Jiunge na wasomaji wetu kupata habari za michezo na ubashiri
          </p>
        </div>

        {/* Signup Form */}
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
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-[#004534] hover:bg-[#0C6951] text-white py-3 text-lg rounded-full"
          >
            <CheckCircle className="mr-2 h-5 w-5" />
            Jisajili Sasa
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center pt-8">
          <p className="text-sm text-[#807979]">
            © 2025 SportsLeo.co.tz - Tovuti kuu ya habari za michezo Tanzania
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsletterLanding;