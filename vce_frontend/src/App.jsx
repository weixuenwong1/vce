import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation, matchPath, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import PageMetadata from './components/PageMetadata'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'


// heavy 
const Summaries = lazy(() => import('./pages/Summaries'))         
const Problems = lazy(() => import('./pages/Problems'))
const SAC = lazy(() => import('./pages/SAC'))

// medium / general
const Practice = lazy(() => import('./pages/Practice'))
const Chapters = lazy(() => import('./pages/Chapters'))
const PracticeSAC = lazy(() => import('./pages/PracticeSAC'))

// light 
const Home = lazy(() => import('./pages/Home'))
const Register = lazy(() => import('./pages/Register'))
const Login = lazy(() => import('./pages/Login'))
const GoPro = lazy(() => import('./pages/GoPro'))
const Tutoring = lazy(() => import('./pages/Tutoring'))
const ChoosePlan = lazy(() => import('./pages/ChoosePlan'))
const CheckoutSuccess = lazy(() => import('./pages/CheckoutSuccess'))
const PasswordResetRequest = lazy(() => import('./pages/PasswordResetRequest'))
const PasswordReset = lazy(() => import('./pages/PasswordReset'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsOfService = lazy(() => import('./pages/TermsOfService'))
const HowToUseChuba = lazy(() => import('./pages/UsingChuba'))
const FreeVceResources = lazy(() => import('./pages/FreeVceResources'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Fallback = lazy(() => import('./pages/Fallback'))

export default function App() {
  const location = useLocation()
  const path = location.pathname

  const noNavbar = [
    '/login',
    '/register',
    '/request/password_reset',
    '/password-reset/:token'
  ].some(pattern => matchPath({ path: pattern, end: true }, path))

  const noFooter = [
    '/login',
    '/register',
    '/request/password_reset',
    '/password-reset/:token',
    '/practice-sac/:subject/:chapter_slug',
    '/practice/:subject/:chapter_slug/:topic_slug',
    '/summaries/:subject/:chapter_slug/:topic_slug'
  ].some(pattern => matchPath({ path: pattern, end: true }, path))

  return (
    <div className="app-shell">
      <PageMetadata />
      <ScrollToTop />
      {!noNavbar && <Navbar />}

      <main className="page-main" id="content">
        <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar />
        <Suspense fallback={<div className="route-skeleton" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/go-pro" element={<GoPro />} />
            <Route path="/tutoring" element={<Tutoring />} />
            <Route path="/choose-plan/:planId" element={<ChoosePlan />} />
            <Route path="/request/password_reset" element={<PasswordResetRequest />} />
            <Route path="/password-reset/:token" element={<PasswordReset />} />

            <Route path="/summaries/:subject" element={<Chapters />} />
            <Route path="/summaries/:subject/:chapter_slug/:topic_slug" element={<Summaries />} />
            <Route path="/practice/:subject" element={<Practice />} />
            <Route path="/practice/:subject/:chapter_slug/:topic_slug" element={<Problems />} />
            <Route path="/practice-sac/:subject" element={<PracticeSAC />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/how-to-use-chuba" element={<HowToUseChuba />} />
            <Route path="/free-vce-resources" element={<FreeVceResources />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="/500" element={<Fallback />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/practice-sac/:subject/:chapter_slug" element={<SAC />} />
              <Route path="/checkout/success" element={<CheckoutSuccess />} />
            </Route>

            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </main>

      {!noFooter && <Footer />}
      <CookieConsent />
    </div>
  );
}
