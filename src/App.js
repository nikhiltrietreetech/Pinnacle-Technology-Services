import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import BIMModeling from "./pages/BIMModeling";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import Careers from "./pages/Careers";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import CivilArchitectural from "./pages/CivilArchitectural";
import CloudMigration from "./pages/CloudMigration";
import Contact from "./pages/Contact";
import DataCenterSetup from "./pages/DataCenterSetup";
import DraftingDetailing from "./pages/DraftingDetailing";
import EngineeringServices from "./pages/EngineeringServices";
import ServiceDetail from "./pages/ServiceDetail";
import HvacMep from "./pages/HvacMep";
import ITServices from "./pages/ITServices";
import ManagedServices from "./pages/ManagedServices";
import NetworkDesign from "./pages/NetworkDesign";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import SecurityCompliance from "./pages/SecurityCompliance";
import Sitemap from "./pages/Sitemap";
import StructuralSteel from "./pages/StructuralSteel";
import Terms from "./pages/Terms";
import ItServiceDetail from "./pages/ItServiceDetails";
import CaseStudiesDetails from "./pages/CaseStudiesDetails";
import BlogListDetails from "./pages/BlogListDetails";

function App() {
  return (
    <>
   
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/engineering-services" element={<EngineeringServices />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
        <Route path="/bim-modeling" element={<BIMModeling />} />
        <Route path="/drafting-detailing" element={<DraftingDetailing />} />
        <Route path="/civil-architectural" element={<CivilArchitectural />} />
        <Route path="/structural-steel" element={<StructuralSteel />} />
        <Route path="/hvac-mep" element={<HvacMep />} />
        <Route path="/it-services" element={<ITServices />} />
        <Route path="/itservice/:id" element={<ItServiceDetail />} />
        <Route path="/cloud-migration" element={<CloudMigration />} />
        <Route path="/data-center-setup" element={<DataCenterSetup />} />
        <Route path="/network-design" element={<NetworkDesign />} />
        <Route path="/managed-services" element={<ManagedServices />} />
        <Route path="/security-compliance" element={<SecurityCompliance />} />
        <Route path="/case-studies" element={<CaseStudies />} />
         <Route path="/case-study/:id" element={< CaseStudiesDetails/>} />
        {/* <Route path="/case-study/:id" element={<CaseStudyDetail />} /> */}
        <Route path="/blog" element={<BlogList />} />
         <Route path="/blog/:id" element={< BlogListDetails/>} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      
   
    <Footer />
    </>
  );
}

export default App;
