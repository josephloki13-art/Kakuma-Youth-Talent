// src/pages/NotFoundPage.jsx
// 404 Not Found page
import { Link } from 'react-router-dom';
import { Button } from '../components/Common/Button';
import { FaHome } from 'react-icons/fa';

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-300px)] flex items-center justify-center py-12">
      <div className="text-center">
        <div className="text-9xl font-bold text-[#87B6BC] mb-4">404</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button variant="primary" className="flex items-center gap-2 mx-auto">
            <FaHome />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}