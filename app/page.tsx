'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Home() {
  const router = useRouter();

  const handleLoginClick = () => {
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center">
          {/* Logo */}
          <div className="mb-8">
            <Image
              src="/AGlogo.webp"
              alt="AgroGreen Logo"
              width={120}
              height={120}
              className="mx-auto"
            />
          </div>
          
          {/* Welcome Text */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome to WMS
          </h1>
          <p className="text-gray-600 mb-8">
            Warehouse Management System
          </p>
          
          {/* Login Button */}
          <Button 
            onClick={handleLoginClick}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            size="lg"
          >
            Go to Login
          </Button>
          
          {/* Optional additional info */}
          <p className="text-sm text-gray-500 mt-6">
            Secure access to your warehouse operations
          </p>
        </div>
      </div>
    </div>
  );
}