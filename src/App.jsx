import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { useSeo } from './lib/useSeo'
import Home from './pages/Home'
import Programs from './pages/Programs'
import Funding from './pages/Funding'
import StartupFunding from './pages/StartupFunding'
import Startups from './pages/Startups'
import { EventDetail, Events } from './pages/Events'
import { Gallery, Newsletters, Press } from './pages/Media'
import About from './pages/About'
import Contact from './pages/Contact'
import Apply from './pages/Apply'
import { AboutIic, Achievements, Ambassadors, Directors, ECell, Members, Mous, SubmitIicReport, VisionMission, Yukti } from './pages/Institute'

function NotFound() {
  useSeo('Page not found', 'This page has moved or doesn’t exist. Find programs, funding, startups and events at GLBCRI.', { noindex: true })
  return (
    <section className="container-x section text-center">
      <p className="text-7xl font-extrabold text-gold-300">404</p>
      <h1 className="mt-4 text-3xl font-extrabold">This page moved or doesn’t exist</h1>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/" className="btn-outline">Go home</Link>
        <Link to="/apply" className="btn-primary">Apply for Incubation</Link>
      </div>
    </section>
  )
}

export function AppRoutes() {
  return (
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programs" element={<Programs />} />
          <Route path="funding" element={<Funding />} />
          <Route path="startup-funding-greater-noida" element={<StartupFunding />} />
          <Route path="startups" element={<Startups />} />
          <Route path="events" element={<Events />} />
          {/* Media tabs come before :slug so "gallery" isn't read as an event slug */}
          <Route path="events/gallery" element={<Gallery />} />
          <Route path="events/newsletters" element={<Newsletters />} />
          <Route path="events/press" element={<Press />} />
          <Route path="events/:slug" element={<EventDetail />} />
          <Route path="about" element={<About />} />
          <Route path="about/vision-mission" element={<VisionMission />} />
          <Route path="about/directors" element={<Directors />} />
          <Route path="about/mous" element={<Mous />} />
          <Route path="iic" element={<AboutIic />} />
          <Route path="iic/achievements" element={<Achievements />} />
          <Route path="iic/members" element={<Members />} />
          <Route path="iic/innovation-ambassadors" element={<Ambassadors />} />
          <Route path="iic/yukti" element={<Yukti />} />
          <Route path="iic/submit-report" element={<SubmitIicReport />} />
          <Route path="e-cell" element={<ECell />} />
          <Route path="contact" element={<Contact />} />
          <Route path="apply" element={<Apply />} />
          {/* Old site URLs → new pages */}
          <Route path="index.php" element={<Home />} />
          <Route path="Participation.php" element={<Gallery />} />
          <Route path="Organized-Programs.php" element={<Gallery />} />
          <Route path="Newsletters.php" element={<Newsletters />} />
          <Route path="Media.php" element={<Press />} />
          <Route path="vision-mission.php" element={<Navigate to="/about/vision-mission" replace />} />
          <Route path="Directors.php" element={<Navigate to="/about/directors" replace />} />
          <Route path="Mou.php" element={<Navigate to="/about/mous" replace />} />
          <Route path="About-IIC.php" element={<Navigate to="/iic" replace />} />
          <Route path="Achievements.php" element={<Navigate to="/iic/achievements" replace />} />
          <Route path="Faculty-Members.php" element={<Navigate to="/iic/members" replace />} />
          <Route path="Student-Members.php" element={<Navigate to="/iic/members#students" replace />} />
          <Route path="Innovation-Ambassadors.php" element={<Navigate to="/iic/innovation-ambassadors" replace />} />
          <Route path="Yukti.php" element={<Navigate to="/iic/yukti" replace />} />
          <Route path="Submit-IIC-Report.php" element={<Navigate to="/iic/submit-report" replace />} />
          <Route path="E-cell.php" element={<Navigate to="/e-cell" replace />} />
          <Route path="Udyami-Cell.php" element={<Navigate to="/e-cell#udyami" replace />} />
          <Route path="udyami-cell-events.php" element={<Navigate to="/e-cell#udyami" replace />} />
          <Route path="About-us.php" element={<Navigate to="/about" replace />} />
          <Route path="Contact-Us.php" element={<Navigate to="/contact" replace />} />
          <Route path="Focus-Sector.php" element={<Navigate to="/programs#focus-sectors" replace />} />
          <Route path="Incubation-Policies.php" element={<Navigate to="/programs#policies" replace />} />
          <Route path="Prayasee-2022-23.php" element={<Navigate to="/funding#prayasee-2022-23" replace />} />
          <Route path="Prayasee-2023-24.php" element={<Navigate to="/funding#prayasee-2023-24" replace />} />
          <Route path="Students-Entrepreneurs.php" element={<Navigate to="/startups#student-entrepreneurs" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  )
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
