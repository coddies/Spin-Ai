import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx'
import TermsOfServicePage from './pages/TermsOfServicePage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import FAQPage from './pages/FAQPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import BlogPost1 from './pages/blog/BlogPost1.jsx'
import BlogPost2 from './pages/blog/BlogPost2.jsx'
import BlogPost3 from './pages/blog/BlogPost3.jsx'
import BlogPost4 from './pages/blog/BlogPost4.jsx'
import BlogPost5 from './pages/blog/BlogPost5.jsx'
import BlogPost6 from './pages/blog/BlogPost6.jsx'
import BlogPost7 from './pages/blog/BlogPost7.jsx'
import BlogPost8 from './pages/blog/BlogPost8.jsx'
import BlogPost9 from './pages/blog/BlogPost9.jsx'
import BlogPost10 from './pages/blog/BlogPost10.jsx'
import BlogPost11 from './pages/blog/BlogPost11.jsx'
import AboutPage from './pages/AboutPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/how-to-build-ai-wheel-spinner" element={<BlogPost1 />} />
        <Route path="/blog/how-to-make-your-first-ai-app" element={<BlogPost2 />} />
        <Route path="/blog/generative-ai-vs-traditional-ai" element={<BlogPost3 />} />
        <Route path="/blog/building-ai-apps-with-fastapi" element={<BlogPost4 />} />
        <Route path="/blog/ai-video-generation-case-study" element={<BlogPost5 />} />
        <Route path="/blog/spin-wheel-for-classroom" element={<BlogPost6 />} />
        <Route path="/blog/random-name-picker-giveaway" element={<BlogPost7 />} />
        <Route path="/blog/what-to-eat-dinner-wheel" element={<BlogPost8 />} />
        <Route path="/blog/yes-or-no-wheel" element={<BlogPost9 />} />
        <Route path="/blog/random-team-generator" element={<BlogPost10 />} />
        <Route path="/blog/truth-or-dare-wheel" element={<BlogPost11 />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
