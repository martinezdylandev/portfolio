import PageMeta from "../../components/page-meta/PageMeta";
import AboutMeDetailed from "../../features/about-me-detailed/AboutMeDetailed";

const AboutPage = () => {
   return (
      <>
         <PageMeta
            title="About — Dylan Martinez"
            description="Learn more about Dylan Martinez — full-stack developer, background, skills, and what I work on."
         />
         <div className="about-page">
            <AboutMeDetailed />
         </div>
      </>
   );
};

export default AboutPage;
