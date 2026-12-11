/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificateModal } from './components/CertificateModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import type { CertificateItem, ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090D] text-[#F3F4F6]">
      <Navbar />

      <main>
        <HeroSection onOpenResumePreview={() => setResumePreviewOpen(true)} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CertificationsSection onSelectCertificate={setSelectedCertificate} />
        <AchievementsSection onSelectCertificate={setSelectedCertificate} />
        <ExperienceSection />
        <ResumeSection onOpenResumePreview={() => setResumePreviewOpen(true)} />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <ResumeModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </div>
  );
}
