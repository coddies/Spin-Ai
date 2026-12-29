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
import BlogPost6 from './pages/blog/BlogPost6.jsx'
import BlogPost7 from './pages/blog/BlogPost7.jsx'
import BlogPost8 from './pages/blog/BlogPost8.jsx'
import BlogPost9 from './pages/blog/BlogPost9.jsx'
import BlogPost10 from './pages/blog/BlogPost10.jsx'
import BlogPost11 from './pages/blog/BlogPost11.jsx'
import BlogPost12 from './pages/blog/BlogPost12.jsx'
import BlogPost13 from './pages/blog/BlogPost13.jsx'
import BlogPost14 from './pages/blog/BlogPost14.jsx'
import BlogPost15 from './pages/blog/BlogPost15.jsx'
import BlogPost16 from './pages/blog/BlogPost16.jsx'
import BlogPost17 from './pages/blog/BlogPost17.jsx'
import BlogPost18 from './pages/blog/BlogPost18.jsx'
import BlogPost19 from './pages/blog/BlogPost19.jsx'
import BlogPost20 from './pages/blog/BlogPost20.jsx'
import BlogPost21 from './pages/blog/BlogPost21.jsx'
import BlogPost22 from './pages/blog/BlogPost22.jsx'
import BlogPost23 from './pages/blog/BlogPost23.jsx'
import BlogPost24 from './pages/blog/BlogPost24.jsx'
import BlogPost25 from './pages/blog/BlogPost25.jsx'
import BlogPost26 from './pages/blog/BlogPost26.jsx'
import BlogPost27 from './pages/blog/BlogPost27.jsx'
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
        <Route path="/blog/spin-wheel-for-classroom" element={<BlogPost6 />} />
        <Route path="/blog/random-name-picker-giveaway" element={<BlogPost7 />} />
        <Route path="/blog/what-to-eat-dinner-wheel" element={<BlogPost8 />} />
        <Route path="/blog/yes-or-no-wheel" element={<BlogPost9 />} />
        <Route path="/blog/random-team-generator" element={<BlogPost10 />} />
        <Route path="/blog/truth-or-dare-wheel" element={<BlogPost11 />} />
        <Route path="/blog/random-number-picker" element={<BlogPost12 />} />
        <Route path="/blog/prize-wheel" element={<BlogPost13 />} />
        <Route path="/blog/chore-wheel" element={<BlogPost14 />} />
        <Route path="/blog/movie-picker-wheel" element={<BlogPost15 />} />
        <Route path="/blog/secret-santa-name-picker" element={<BlogPost16 />} />
        <Route path="/blog/wheel-of-names" element={<BlogPost17 />} />
        <Route path="/blog/spin-the-bottle-alternatives" element={<BlogPost18 />} />
        <Route path="/blog/would-you-rather-wheel" element={<BlogPost19 />} />
        <Route path="/blog/icebreaker-questions-wheel" element={<BlogPost20 />} />
        <Route path="/blog/decision-wheel" element={<BlogPost21 />} />
        <Route path="/blog/random-letter-generator" element={<BlogPost22 />} />
        <Route path="/blog/random-word-generator" element={<BlogPost23 />} />
        <Route path="/blog/random-color-generator" element={<BlogPost24 />} />
        <Route path="/blog/exercise-wheel" element={<BlogPost25 />} />
        <Route path="/blog/random-animal-generator" element={<BlogPost26 />} />
        <Route path="/blog/random-question-generator" element={<BlogPost27 />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
