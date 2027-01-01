import PageMeta from "../../components/page-meta/PageMeta";
import AboutMe from "../../features/about-me/AboutMe";
import ProjectsList from "../../features/projects-list/ProjectsList";

const HomePage = () => {
   return (
      <>
         <PageMeta
            title="Dylan Martinez — Portfolio"
            description="Portfolio of Dylan Martinez — full-stack developer. Discover selected projects, case studies, and the technologies behind them."
         />
         <div className="home-page">
            <AboutMe />
            <ProjectsList />
         </div>
      </>
   );
};

export default HomePage;
