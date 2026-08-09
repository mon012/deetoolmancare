import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How DeeToolMan collects, uses, and protects personal information.",
  alternates: { canonical: "/privacy/" },
  openGraph: { title: "Privacy Policy | DeeToolMan", description: "How DeeToolMan collects, uses, and protects personal information.", url: "/privacy/" },
};

const intro = [
  "DeeToolMan (“us”, “we”, or “our”) operates the DeeToolMan Care website (the “Service”).",
  "This page informs you of our policies regarding the collection, use, and disclosure of Personal Information when you use our Service.",
  "We will not use or share your information with anyone except as described in this Privacy Policy.",
  "We use your Personal Information for providing and improving the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined here, terms have the same meanings as in our Terms and Conditions.",
];

const sections = [
  { title: "Information Collection And Use", paragraphs: ["While using our Service, we may ask you to provide certain personally identifiable information that can be used to contact or identify you."], list: ["Name", "Email address"] },
  { title: "Log Data", paragraphs: ["We collect information that your browser sends whenever you visit our Service. This may include your computer’s IP address, browser type and version, pages visited, visit time and date, time spent on pages, and other statistics."] },
  { title: "Cookies", paragraphs: ["Cookies are files containing a small amount of data, which may include an anonymous unique identifier. They are sent to your browser and stored on your computer’s hard drive.", "We use cookies to collect information. You can instruct your browser to refuse cookies or indicate when a cookie is being sent. If you do not accept cookies, some portions of the Service may not be available."] },
  { title: "Service Providers", paragraphs: ["We may employ third-party companies and individuals to facilitate or provide the Service, perform related services, or help us analyze how the Service is used.", "These third parties have access to Personal Information only to perform these tasks on our behalf and are obligated not to disclose or use it for another purpose."] },
  { title: "Security", paragraphs: ["The security of your Personal Information is important to us, but no method of internet transmission or electronic storage is completely secure. While we use commercially acceptable means to protect it, we cannot guarantee absolute security."] },
  { title: "Links To Other Sites", paragraphs: ["Our Service may contain links to sites not operated by us. We strongly advise you to review the Privacy Policy of every site you visit.", "We have no control over and assume no responsibility for the content, privacy policies, or practices of third-party sites or services."] },
  { title: "Children’s Privacy", paragraphs: ["Our Service does not address anyone under the age of 18.", "We do not knowingly collect personally identifiable information from children under 18. If you are a parent or guardian who is aware that a child has provided Personal Information, please contact us. If discovered, we will delete it from our servers immediately."] },
  { title: "Compliance With Laws", paragraphs: ["We will disclose your Personal Information where required to do so by law or subpoena."] },
  { title: "Changes To This Privacy Policy", paragraphs: ["We may update our Privacy Policy from time to time by posting the new policy on this page.", "You are advised to review this policy periodically. Changes are effective when posted."] },
  { title: "Contact Us", paragraphs: ["If you have questions about this Privacy Policy, please contact us through our support page."] },
];

export default function Privacy() { return <LegalPage title="Privacy Policy" intro={intro} sections={sections} />; }
