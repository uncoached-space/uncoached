import { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import lazyPage from './lib/lazyPage'
import { AuthProvider } from './context/AuthContext'
import { SiteCopyProvider } from './context/SiteCopyContext'
import LandingPage from './pages/LandingPage'
const AboutPage = lazyPage(() => import('./pages/AboutPage'))
const SignUpPage = lazyPage(() => import('./pages/SignUpPage'))
const SignInPage = lazyPage(() => import('./pages/SignInPage'))
const ResetPasswordPage = lazyPage(() => import('./pages/ResetPasswordPage'))
const AuthConfirmPage = lazyPage(() => import('./pages/AuthConfirmPage'))
const PricingPage = lazyPage(() => import('./pages/PricingPage'))
const PractitionersPage = lazyPage(() => import('./pages/PractitionersPage'))
const GiftPage = lazyPage(() => import('./pages/GiftPage'))
const RedeemPage = lazyPage(() => import('./pages/RedeemPage'))
const PartnershipPage = lazyPage(() => import('./pages/PartnershipPage'))
const PartnershipApplyPage = lazyPage(() => import('./pages/PartnershipApplyPage'))
const TermsPage = lazyPage(() => import('./pages/legal/TermsPage'))
const PrivacyPage = lazyPage(() => import('./pages/legal/PrivacyPage'))
const BillingPage = lazyPage(() => import('./pages/legal/BillingPage'))
import ScrollToTop from './components/ScrollToTop'
import StickyMobileCTA from './components/StickyMobileCTA'
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage'))
import { Analytics } from '@vercel/analytics/react'
import ProtectedRoute from './components/ProtectedRoute'
import AdminProtectedRoute from './components/AdminProtectedRoute'
const AdminLayout = lazyPage(() => import('./components/AdminLayout'))

// Admin Pages
const AdminDashboardPage = lazyPage(() => import('./pages/admin/AdminDashboardPage'))
const AdminAudioFamiliesPage = lazyPage(() => import('./pages/admin/AdminAudioFamiliesPage'))
const AdminAudioBreathsPage = lazyPage(() => import('./pages/admin/AdminAudioBreathsPage'))
const AdminGuidedShiftCategoriesPage = lazyPage(() => import('./pages/admin/AdminGuidedShiftCategoriesPage'))
const AdminGuidedShiftsPage = lazyPage(() => import('./pages/admin/AdminGuidedShiftsPage'))
const AdminPocketPromptCategoriesPage = lazyPage(() => import('./pages/admin/AdminPocketPromptCategoriesPage'))
const AdminPocketPromptsPage = lazyPage(() => import('./pages/admin/AdminPocketPromptsPage'))
const AdminClarityCardsPage = lazyPage(() => import('./pages/admin/AdminClarityCardsPage'))
const AdminAffirmationCategoriesPage = lazyPage(() => import('./pages/admin/AdminAffirmationCategoriesPage'))
const AdminAffirmationsPage = lazyPage(() => import('./pages/admin/AdminAffirmationsPage'))
const AdminAfformationsPage = lazyPage(() => import('./pages/admin/AdminAfformationsPage'))
const AdminVoiceNotesPage = lazyPage(() => import('./pages/admin/AdminVoiceNotesPage'))
const AdminPractitionersPage = lazyPage(() => import('./pages/admin/AdminPractitionersPage'))
const AdminSiteCopyPage = lazyPage(() => import('./pages/admin/AdminSiteCopyPage'))
const AdminAgreementRecordsPage = lazyPage(() => import('./pages/admin/AdminAgreementRecordsPage'))
const AdminBackupPage = lazyPage(() => import('./pages/admin/AdminBackupPage'))

// Member Pages
const DashboardPage = lazyPage(() => import('./pages/member/DashboardPage'))
const FieldPage = lazyPage(() => import('./pages/member/FieldPage'))
const AudioBreathsPage = lazyPage(() => import('./pages/member/AudioBreathsPage'))
const AudioBreathPlayerPage = lazyPage(() => import('./pages/member/AudioBreathPlayerPage'))
const GuidedShiftsPage = lazyPage(() => import('./pages/member/GuidedShiftsPage'))
const GuidedShiftPlayerPage = lazyPage(() => import('./pages/member/GuidedShiftPlayerPage'))
const PocketPromptsPage = lazyPage(() => import('./pages/member/PocketPromptsPage'))
const ClarityCardsPage = lazyPage(() => import('./pages/member/ClarityCardsPage'))
const ClarityCardDetailPage = lazyPage(() => import('./pages/member/ClarityCardDetailPage'))
const AfformationsPage = lazyPage(() => import('./pages/member/AfformationsPage'))
const VoiceNotesPage = lazyPage(() => import('./pages/member/VoiceNotesPage'))
const ProfilePage = lazyPage(() => import('./pages/member/ProfilePage'))
const MemberBillingPage = lazyPage(() => import('./pages/member/BillingPage'))

function App() {
  return (
    <AuthProvider>
      <SiteCopyProvider>
      <BrowserRouter>
        <ScrollToTop />
        <StickyMobileCTA />
        {/* Every page except the home page loads only when it's visited, so the
            first visit downloads far less. The blank cream screen shows for the
            split second a page takes to arrive. */}
        <Suspense fallback={<div className="min-h-screen bg-bone" aria-busy="true" />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/auth/confirm" element={<AuthConfirmPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          {/* Hidden from the public while it holds sample profiles (Johanna,
              10 Nov 2026). Admins can open it to review the wording (30 Nov).
              To make it public again, drop the AdminProtectedRoute wrapper
              and restore the menu link in Navbar.jsx. */}
          <Route
            path="/practitioners"
            element={
              <AdminProtectedRoute>
                <PractitionersPage />
              </AdminProtectedRoute>
            }
          />
          <Route path="/gift" element={<GiftPage />} />
          <Route path="/redeem" element={<RedeemPage />} />
          {/* Practitioner Partnership — intentionally not linked in the nav;
              Johanna shares this link directly with practitioners. */}
          <Route path="/partnership" element={<PartnershipPage />} />
          <Route path="/partnership/apply" element={<PartnershipApplyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/billing" element={<BillingPage />} />

          {/* Protected Routes (require auth) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requireSubscription={true}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/field"
            element={
              <ProtectedRoute requireSubscription={true}>
                <FieldPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/audio-breaths"
            element={
              <ProtectedRoute requireSubscription={true}>
                <AudioBreathsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/audio-breaths/:id"
            element={
              <ProtectedRoute requireSubscription={true}>
                <AudioBreathPlayerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/guided-shifts"
            element={
              <ProtectedRoute requireSubscription={true}>
                <GuidedShiftsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/guided-shifts/:id"
            element={
              <ProtectedRoute requireSubscription={true}>
                <GuidedShiftPlayerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/pocket-prompts"
            element={
              <ProtectedRoute requireSubscription={true}>
                <PocketPromptsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/clarity-cards"
            element={
              <ProtectedRoute requireSubscription={true}>
                <ClarityCardsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/clarity-cards/:id"
            element={
              <ProtectedRoute requireSubscription={true}>
                <ClarityCardDetailPage />
              </ProtectedRoute>
            }
          />
          {/* Afformations was renamed Better Questions (Nov 2026). The old
              address still works, so saved links and bookmarks don't break. */}
          <Route path="/dashboard/afformations" element={<Navigate to="/dashboard/better-questions" replace />} />
          <Route path="/dashboard/betterquestions" element={<Navigate to="/dashboard/better-questions" replace />} />
          <Route
            path="/dashboard/better-questions"
            element={
              <ProtectedRoute requireSubscription={true}>
                <AfformationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/voice-notes"
            element={
              <ProtectedRoute requireSubscription={true}>
                <VoiceNotesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/billing"
            element={
              <ProtectedRoute>
                <MemberBillingPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="audio-families" element={<AdminAudioFamiliesPage />} />
            <Route path="audio-breaths" element={<AdminAudioBreathsPage />} />
            <Route path="guided-shift-categories" element={<AdminGuidedShiftCategoriesPage />} />
            <Route path="guided-shifts" element={<AdminGuidedShiftsPage />} />

            <Route path="pocket-prompt-categories" element={<AdminPocketPromptCategoriesPage />} />
            <Route path="pocket-prompts" element={<AdminPocketPromptsPage />} />

            <Route path="clarity-cards" element={<AdminClarityCardsPage />} />

            <Route path="affirmation-categories" element={<AdminAffirmationCategoriesPage />} />
            <Route path="affirmations" element={<AdminAffirmationsPage />} />
            <Route path="afformations" element={<AdminAfformationsPage />} />

            <Route path="voice-notes" element={<AdminVoiceNotesPage />} />

            <Route path="practitioners" element={<AdminPractitionersPage />} />
            <Route path="site-copy" element={<AdminSiteCopyPage />} />
            <Route path="agreement-records" element={<AdminAgreementRecordsPage />} />
            <Route path="backup" element={<AdminBackupPage />} />
          </Route>
          {/* 404 — any unknown URL */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
        <Analytics />
      </BrowserRouter>
      </SiteCopyProvider>
    </AuthProvider>
  )
}

export default App
