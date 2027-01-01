import React from "react";
import PageMeta from "../../components/page-meta/PageMeta";
import ContactPageContent from "../../features/contact-page/ContactPageContent";

const ContactPage = (): React.ReactElement => {
   return (
      <>
         <PageMeta
            title="Contact — Dylan Martinez"
            description="Get in touch with Dylan Martinez for collaborations, freelance work, or any questions."
         />
         <div className="contact-page">
            <ContactPageContent />
         </div>
      </>
   );
};

export default ContactPage;
