import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import { AppProvider } from './store/useApp'
import Landing from './pages/Landing'
import RoomList from './pages/RoomList'
import RoomDetail from './pages/RoomDetail'
import RoomRequestNew from './pages/RoomRequestNew'
import MbtiTest from './pages/MbtiTest'
import MbtiResult from './pages/MbtiResult'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import WellnessLayout from './pages/wellness/WellnessLayout'
import WellnessHome from './pages/wellness/WellnessHome'
import WellnessMarine from './pages/wellness/WellnessMarine'
import WellnessPrivacy from './pages/wellness/WellnessPrivacy'
import {
  BrandPage,
  EquipmentPage,
  LocationPage,
  ProgramPage,
  ReviewPage,
  StartupPage,
} from './pages/wellness/WellnessPages'
import { MARINE_OPEN } from './pages/wellness/data'
import { fromLegacyPath } from './pages/wellness/pages'

// 예전 주소(/wellness, /wellness/brand)로 들어오면 지금 주소(/, /brand)로 돌려보낸다.
function LegacyWellness() {
  const { pathname } = useLocation()
  return <Navigate to={fromLegacyPath(pathname)} replace />
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* 기존 '새벽의 댓글창'은 /dawn 아래에 남겨 둔다. */}
          <Route element={<Layout />}>
            <Route path="dawn" element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="rooms" element={<RoomList />} />
            <Route path="room/:roomId" element={<RoomDetail />} />
            <Route
              path="room-request/new"
              element={
                <ProtectedRoute>
                  <RoomRequestNew />
                </ProtectedRoute>
              }
            />
            <Route
              path="mbti"
              element={
                <ProtectedRoute>
                  <MbtiTest />
                </ProtectedRoute>
              }
            />
            <Route
              path="mbti/result"
              element={
                <ProtectedRoute>
                  <MbtiResult />
                </ProtectedRoute>
              }
            />
            <Route path="about" element={<About />} />
          </Route>
          <Route path="wellness/*" element={<LegacyWellness />} />
          {/* 예뻐졌다 웰니스 스튜디오 — 사이트 첫 주소(/)가 메인이고, 하위 페이지는 /brand, /program … 이다(주소는 pages.js PAGES). */}
          <Route element={<WellnessLayout />}>
            <Route index element={<WellnessHome />} />
            <Route path="marine" element={MARINE_OPEN ? <WellnessMarine /> : <Navigate to="/" replace />} />
            <Route path="privacy" element={<WellnessPrivacy />} />
            <Route path="brand" element={<BrandPage />} />
            <Route path="program" element={<ProgramPage />} />
            <Route path="equipment" element={<EquipmentPage />} />
            <Route path="dome" element={<Navigate to="/equipment" replace />} />
            <Route path="review" element={<ReviewPage />} />
            <Route path="location" element={<LocationPage />} />
            <Route path="startup" element={<StartupPage />} />
            {/* 없는 주소는 빈 화면 대신 메인으로 돌려보낸다 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
