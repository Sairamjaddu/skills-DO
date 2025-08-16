import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Admission from './pages/Admission';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState<any>({});

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      const [page, ...params] = hash.split('/');
      setCurrentPage(page);
      setPageParams(params.length > 0 ? params : {});
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'courses':
        if (pageParams[0] === 'digital-marketing-fundamentals') {
          return <CourseDetail courseId="fundamentals" navigate={navigate} />;
        }
        if (pageParams[0] === 'advanced-digital-marketing-ai') {
          return <CourseDetail courseId="advanced" navigate={navigate} />;
        }
        return <Courses navigate={navigate} />;
      case 'admission':
        return <Admission navigate={navigate} />;
      case 'blog':
        if (pageParams[0]) {
          return <BlogPost slug={pageParams[0]} navigate={navigate} />;
        }
        return <Blog navigate={navigate} />;
      case 'contact':
        return <Contact navigate={navigate} />;
      default:
        return <Home navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} navigate={navigate} />
      <main>
        {renderPage()}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}

export default App;