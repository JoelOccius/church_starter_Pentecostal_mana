/*import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Services from './pages/Services.jsx'
import Events from './pages/Events.jsx'
import Gallery from './pages/Gallery.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import Donate from './pages/Donate.jsx'
import Sermons from './pages/Sermons.jsx'
import Ministries from './pages/Ministries.jsx'
import Leadership from './pages/Leadership.jsx'
import Testimonials from './pages/Testimonials.jsx'
import FAQ from './pages/FAQ.jsx'
import Resources from './pages/Resources.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotFound from './pages/NotFound.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col text-gray-800">
      <Header />
      
      <main className="container mx-auto flex-1 px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/app" element={<DashboardLayout />} />      
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboardLayout" element={<DashboardLayout/>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  )
}*/


/*import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Sermons from "./pages/Sermons";
import Ministries from "./pages/Ministries";
import Events from "./pages/Events";
import Blog from "./pages/Blog";
import Gallery from "./pages/Gallery";
import Donate from "./pages/Donate";
import PrayerRequest from "./pages/PrayerRequest";
import Volunteers from "./pages/Volunteers";
import Leadership from "./pages/Leadership";
import Mission from "./pages/Mission";
import Beliefs from "./pages/Beliefs";
import Resources from "./pages/Resources";
import BibleStudy from "./pages/BibleStudy";
import Testimonials from "./pages/Testimonials";
import FAQ from "./pages/FAQ";
import ContactTeam from "./pages/ContactTeam";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/sermons" element={<Sermons />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/events" element={<Events />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/prayer-request" element={<PrayerRequest />} />
        <Route path="/volunteers" element={<Volunteers />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/beliefs" element={<Beliefs />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/bible-study" element={<BibleStudy />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact-team" element={<ContactTeam />} />
      </Routes>
    </Router>
  );
}

export default App;*/


import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Services from "./pages/Services.jsx";
import Events from "./pages/Events.jsx";
import Gallery from "./pages/Gallery.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import Donate from "./pages/Donate.jsx";
import Sermons from "./pages/Sermons.jsx";
import Ministries from "./pages/Ministries.jsx";
import Leadership from "./pages/Leadership.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import FAQ from "./pages/FAQ.jsx";
import Resources from "./pages/Resources.jsx";
// import Register from "./pages/Register.jsx";
// import Login from "./pages/Login.jsx";
// import Profile from "./pages/Profile.jsx";
import Dashboard from "./pages/Dashboard.jsx";
// import NotFound from "./pages/NotFound.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";

import Brothers from './pages/Brothers.jsx'
import Sisters from './pages/Sisters.jsx'
import Youth from './pages/Youth.jsx'
import Children from './pages/Children.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col text-gray-800">
      <Header />

      <main className="container mx-auto flex-1 px-6 py-8">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/resources" element={<Resources />} />
          {/* <Route path="/register" element={<Register />} /> */}
          {/* <Route path="/login" element={<Login />} /> */}
          {/* <Route path="*" element={<NotFound />} /> */}

          {/* Dashboard routes (nested) */}
          <Route path="/app" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            {/* <Route path="profile" element={<Profile />} /> */}
            {/* <Route path="faq" element={<FAQ />} /> */}
            <Route path="gallery" element={<Gallery />} />
            <Route path="leadership" element={<Leadership />} />
            <Route path="ministries" element={<Ministries />} />
            <Route path="resources" element={<Resources />} />
            <Route path="testimonials" element={<Testimonials />} />
            {/* <Route path="register" element={<Register />} /> */}
            {/* <Route path="*" element={<NotFound />} /> */}

            <Route path="dashboard" element={<Dashboard />} />
            <Route path="brothers" element={<Brothers />} />
            <Route path="sisters" element={<Sisters />} />
            <Route path="youth" element={<Youth />} />
            <Route path="children" element={<Children />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </div>
  );
}


