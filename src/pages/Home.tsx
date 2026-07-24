import { lazy, Suspense } from 'react';
import HeroSlider from '../components/HeroSlider/HeroSlider';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import SectionSkeleton from '../components/SectionSkeleton/SectionSkeleton';
import DeferredSection from '../components/DeferredSection/DeferredSection';

const CompanyVideo = lazy(() => import('../components/CompanyVideo/CompanyVideo'));
const Portfolio = lazy(() => import('../components/Portfolio/Portfolio'));
const WorkProcess = lazy(() => import('../components/WorkProcess/WorkProcess'));
const Testimonials = lazy(() => import('../components/Testimonials/Testimonials'));
const Partners = lazy(() => import('../components/Partners/Partners'));
const ProposalForm = lazy(() => import('../components/ProposalForm/ProposalForm'));
const Contact = lazy(() => import('../components/Contact/Contact'));

export default function Home() {
  return (
    <>
      <HeroSlider />
      <About />
      <Services />
      <DeferredSection id="video" height={560}>
        <Suspense fallback={<SectionSkeleton height={560} />}>
          <CompanyVideo />
        </Suspense>
      </DeferredSection>
      <WhyChooseUs />
      <DeferredSection id="portfolio" height={720}>
        <Suspense fallback={<SectionSkeleton height={720} />}>
          <Portfolio />
        </Suspense>
      </DeferredSection>
      <DeferredSection id="como-trabalhamos" height={480}>
        <Suspense fallback={<SectionSkeleton height={480} />}>
          <WorkProcess />
        </Suspense>
      </DeferredSection>
      <DeferredSection height={420}>
        <Suspense fallback={<SectionSkeleton height={420} />}>
          <Testimonials />
        </Suspense>
      </DeferredSection>
      <DeferredSection height={200}>
        <Suspense fallback={<SectionSkeleton height={200} />}>
          <Partners />
        </Suspense>
      </DeferredSection>
      <DeferredSection height={640}>
        <Suspense fallback={<SectionSkeleton height={640} />}>
          <ProposalForm />
        </Suspense>
      </DeferredSection>
      <DeferredSection id="contactos" height={480}>
        <Suspense fallback={<SectionSkeleton height={480} />}>
          <Contact />
        </Suspense>
      </DeferredSection>
    </>
  );
}
