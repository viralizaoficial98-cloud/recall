import { useTranslation } from 'react-i18next';
import { services } from '../../data/services';
import SectionHeading from '../SectionHeading/SectionHeading';
import ServiceCard from './ServiceCard';

export default function Services() {
  const { t } = useTranslation();

  return (
    <section id="servicos" className="section-y bg-brand-gray-50">
      <div className="container-x">
        <SectionHeading tag={t('services.tag')} title={t('services.title')} subtitle={t('services.subtitle')} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
