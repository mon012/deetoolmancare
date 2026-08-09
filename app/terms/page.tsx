import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms governing use of the DeeToolMan Care website.",
  alternates: { canonical: "/terms/" },
  openGraph: { title: "Terms and Conditions | DeeToolMan", description: "Terms governing use of the DeeToolMan Care website.", url: "/terms/" },
};

const intro = [
  "Please read these Terms of Use carefully before using the DeeToolMan Care website operated by DeeToolMan.",
  "Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. They apply to all visitors, users, and others who access or use the Service.",
  "By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part, you may not access the Service.",
];

const sections = [
  { title: "Intellectual Property", paragraphs: ["The Service and its original content, features, and functionality are and will remain the exclusive property of DeeToolMan and its licensors."] },
  { title: "Links To Other Web Sites", paragraphs: ["Our Service may contain links to third-party websites or services that are not owned or controlled by DeeToolMan.", "DeeToolMan has no control over and assumes no responsibility for their content, privacy policies, or practices. You acknowledge that DeeToolMan is not responsible or liable for damage or loss caused or alleged to be caused by use of or reliance on content, goods, or services available through them.", "We strongly advise you to read the terms and privacy policies of any third-party websites or services you visit."] },
  { title: "Termination", paragraphs: ["We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason, including a breach of these Terms.", "Provisions that by their nature should survive termination will survive, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability."] },
  { title: "Disclaimer", paragraphs: ["Use of the Service is at your sole risk. It is provided on an “AS IS” and “AS AVAILABLE” basis, without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, non-infringement, or course of performance."] },
  { title: "Governing Law", paragraphs: ["These Terms are governed and construed in accordance with the laws of Thailand, without regard to conflict-of-law provisions.", "Failure to enforce a right or provision is not a waiver. If a provision is held invalid or unenforceable, the remaining provisions remain in effect. These Terms constitute the entire agreement regarding the Service and replace prior agreements."] },
  { title: "Changes", paragraphs: ["We reserve the right to modify or replace these Terms at our sole discretion. If a revision is material, we will try to provide at least 30 days’ notice before new terms take effect.", "By continuing to use the Service after revisions become effective, you agree to the revised terms. If you do not agree, please stop using the Service."] },
  { title: "Contact Us", paragraphs: ["If you have questions about these Terms, please contact us through our support page."] },
];

export default function Terms() { return <LegalPage title="Terms and Conditions" intro={intro} sections={sections} />; }
