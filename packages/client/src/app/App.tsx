import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import ErrorBoundary from "../components/error-boundary/ErrorBoundary";
import Footer from "../components/footer/Footer";
import GenericErrorPage from "../components/generic-error-page/GenericErrorPage";
import Header from "../components/header/Header";
import NotFoundPage from "../components/not-found-page/NotFoundPage";
import ContactForm from "../features/contact-form/ContactForm";
import Project from "../features/project/Project";
import ScrollToTop from "../utils/scroll-to-top/ScrollToTop";
import { ThemeProvider } from "../utils/theme-provider/themeProvider";
import AboutMePage from "./pages/AboutMePage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";

function AppContent() {
   const location = useLocation();
   const isContactPage = location.pathname === "/contact";

   return (
      <>
         <ScrollToTop />
         <Header />
         <Routes>
            <Route
               path="/"
               element={
                  <ErrorBoundary fallback={<GenericErrorPage />}>
                     <HomePage />
                  </ErrorBoundary>
               }
            />
            <Route
               path="/projects"
               element={
                  <ErrorBoundary fallback={<GenericErrorPage />}>
                     <ProjectsPage />
                  </ErrorBoundary>
               }
            />
            <Route
               path="/projects/:projectSlug"
               element={
                  <ErrorBoundary fallback={<GenericErrorPage />}>
                     <Project />
                  </ErrorBoundary>
               }
            />
            <Route
               path="/contact"
               element={
                  <ErrorBoundary fallback={<GenericErrorPage />}>
                     <ContactPage />
                  </ErrorBoundary>
               }
            />
            <Route
               path="/about"
               element={
                  <ErrorBoundary fallback={<GenericErrorPage />}>
                     <AboutMePage />
                  </ErrorBoundary>
               }
            />
            <Route
               path="*"
               element={
                  <ErrorBoundary fallback={<GenericErrorPage />}>
                     <NotFoundPage />
                  </ErrorBoundary>
               }
            />
         </Routes>
         {!isContactPage && <ContactForm />}
         <Footer />
      </>
   );
}

function App() {
   return (
      <ThemeProvider>
         <BrowserRouter>
            <AppContent />
         </BrowserRouter>
      </ThemeProvider>
   );
}

export default App;
