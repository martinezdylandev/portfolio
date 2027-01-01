import PageMeta from "../../components/page-meta/PageMeta";
import ProjectsListDetailed from "../../features/projects-list-detailed/ProjectsListDetailed";

const ProjectsPage = () => {
   return (
      <>
         <PageMeta
            title="Projects — Dylan Martinez"
            description="Browse all projects by Dylan Martinez — full-stack web applications, tooling, and experiments built with TypeScript, React, Node.js, and more."
         />
         <div className="projects-page">
            <ProjectsListDetailed />
         </div>
      </>
   );
};

export default ProjectsPage;
