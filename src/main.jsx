import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  CircleAlert,
  CircleCheck,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FolderOpen,
  HardHat,
  Home,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Trash2,
  UploadCloud,
  Users,
  X,
  ExternalLink,
  Landmark,
  Leaf,
} from 'lucide-react';
import './styles.css';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzN663p06kiiCnkuwzhcRAKbdICf9PAj5qysph-tSoMzGN0FeFRY2Ef3vCsnCSB6lF7/exec';

const CONTACTS = {
  phone: '+359 898 615 219',
  phoneHref: 'tel:+359898615219',
  email: 'konstellakontrol@outlook.com',
  emailHref: 'mailto:konstellakontrol@outlook.com',
  address: 'гр. Пещера, ул. „Михаил Такев“ 4',
};

const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=%D0%B3%D1%80.%20%D0%9F%D0%B5%D1%89%D0%B5%D1%80%D0%B0%20%D1%83%D0%BB.%20%D0%9C%D0%B8%D1%85%D0%B0%D0%B8%D0%BB%20%D0%A2%D0%B0%D0%BA%D0%B5%D0%B2%204';

const embedMapUrl =
  'https://www.google.com/maps?q=%D0%B3%D1%80.%20%D0%9F%D0%B5%D1%89%D0%B5%D1%80%D0%B0%20%D1%83%D0%BB.%20%D0%9C%D0%B8%D1%85%D0%B0%D0%B8%D0%BB%20%D0%A2%D0%B0%D0%BA%D0%B5%D0%B2%204&output=embed';

function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  function goToPage(nextPage) {
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="siteShell">
      <Header page={page} goToPage={goToPage} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {page === 'home' && <HomePage goToPage={goToPage} />}
      {page === 'about' && <AboutPage goToPage={goToPage} />}
      {page === 'services' && <ServicesPage goToPage={goToPage} />}
      {page === 'renovation' && <RenovationPage goToPage={goToPage} />}
      {page === 'documents' && <DocumentsPage />}
      {page === 'contacts' && <ContactsPage />}
      <Footer goToPage={goToPage} />
    </main>
  );
}

function Header({ page, goToPage, menuOpen, setMenuOpen }) {
  const navItems = [
    { id: 'home', label: 'Начало' },
    { id: 'about', label: 'За нас' },
    { id: 'services', label: 'Услуги' },
    { id: 'renovation', label: 'Саниране' },
    { id: 'documents', label: 'Необходими документи' },
    { id: 'contacts', label: 'Контакти' },
  ];

  return (
    <header className="topHeader">
      <div className="headerContainer">
        <button className="brandBlock" onClick={() => goToPage('home')} aria-label="Начало">
          <img src="/logo.png" alt="Констела Контрол" className="brandLogo" />
          <span className="brandText">
            <strong>Констела Контрол</strong>
            <small>Административни и консултантски услуги</small>
          </span>
        </button>

        <nav className="desktopNav" aria-label="Основна навигация">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => goToPage(item.id)} className={page === item.id ? 'navItem active' : 'navItem'}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="headerContacts">
          <a href={CONTACTS.phoneHref}><Phone size={16} /> {CONTACTS.phone}</a>
          <a href={CONTACTS.emailHref}><Mail size={16} /> {CONTACTS.email}</a>
        </div>

        <button className="menuButton" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobileNav" aria-label="Мобилна навигация">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => goToPage(item.id)} className={page === item.id ? 'mobileNavItem active' : 'mobileNavItem'}>
              {item.label}
            </button>
          ))}
          <div className="mobileContactLine">
            <a href={CONTACTS.phoneHref}><Phone size={16} /> {CONTACTS.phone}</a>
            <a href={CONTACTS.emailHref}><Mail size={16} /> {CONTACTS.email}</a>
          </div>
        </nav>
      )}
    </header>
  );
}

function HomePage({ goToPage }) {
  return (
    <>
      <Hero goToPage={goToPage} />
      <ServiceStrip />
      <HomeProcessAndUpload />
      <StatsBand />
      <QuickContact />
    </>
  );
}

function Hero({ goToPage }) {
  const focusItems = [
    'учредяване на сдружения на собствениците',
    'подготовка и подаване на документи по програми за енергийна ефективност',
    'подготовка на документация за обществени поръчки',
    'административно управление на строителни и енергийни проекти',
    'управление на строителна документация и административни процедури',
  ];

  return (
    <section className="heroLanding">
      <div className="heroOverlay" />
      <div className="container heroContent">
        <div className="heroTextBlock">
          <p className="heroBadge">Констела Контрол</p>
          <h1>Административни решения за строителство и енергийна ефективност</h1>
          <p className="heroIntro">Вашият надежден партньор в:</p>
          <ul className="heroBullets">
            {focusItems.map((item) => (
              <li key={item}><CheckCircle2 size={18} /> {item}</li>
            ))}
          </ul>
          <div className="heroActions">
            <button className="primaryBtn" onClick={() => goToPage('contacts')}>
              <ClipboardList size={20} /> Подай запитване
            </button>
            <button className="ghostBtn" onClick={() => goToPage('documents')}>
              <UploadCloud size={20} /> Качи документи
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceStrip() {
  const items = [
    { icon: <Users />, title: 'Сдружения на собствениците', text: 'Учредяване, управление и административно обслужване на сдружения и етажна собственост.' },
    { icon: <Leaf />, title: 'Енергийна ефективност', text: 'Подготовка и подаване на документи по програми за енергийна ефективност.' },
    { icon: <ClipboardCheck />, title: 'Обществени поръчки', text: 'Подготовка на документация за участие в обществени поръчки по ЗОП.' },
    { icon: <Building2 />, title: 'Строителни проекти', text: 'Административно управление на строителни и енергийни проекти.' },
    { icon: <FolderOpen />, title: 'Строителна документация', text: 'Управление на строителна документация и административни процедури.' },
  ];

  return (
    <section className="serviceStrip">
      <div className="wideContainer stripGrid">
        {items.map((item) => (
          <article className="stripItem" key={item.title}>
            <div className="lineIcon">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HomeProcessAndUpload() {
  return (
    <section className="wideContainer splitSection">
      <div className="processPanel">
        <SectionTitle eyebrow="Процес" title="Как протича процедурата" />
        <ProcessSteps compact />
      </div>
      <div className="uploadPanel">
        <SectionTitle eyebrow="Документи" title="Качи документи" />
        <p>Изпратете ни необходимите данни и файлове бързо и сигурно.</p>
        <RegistrationForm compact />
      </div>
    </section>
  );
}

function StatsBand() {
  const stats = [
    { icon: <Building2 />, value: '100+', label: 'Управлявани сгради' },
    { icon: <Users />, value: '50+', label: 'Сдружения учредени' },
    { icon: <ClipboardList />, value: '200+', label: 'Успешно изпълнени проекта' },
    { icon: <ShieldCheck />, value: '100%', label: 'Коректност и прозрачност' },
  ];

  return (
    <section className="statsBand">
      <div className="wideContainer statsGrid">
        {stats.map((stat) => (
          <div className="statItem" key={stat.label}>
            {stat.icon}
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuickContact() {
  return (
    <section className="wideContainer quickContactSection">
      <div className="contactInfoCard">
        <SectionTitle eyebrow="Контакти" title="Свържете се с нас" />
        <ContactRows />
      </div>
      <div className="sketchCard">
        <Building2 size={72} />
        <p>Проектна координация, документация и административна подкрепа за всеки етап.</p>
      </div>
    </section>
  );
}

function AboutPage({ goToPage }) {
  return (
    <>
      <SimpleHero heroClass="heroAbout" eyebrow="За нас" title="Административна подкрепа с фокус върху резултата" text="Констела Контрол предлага професионални решения в сферата на административните процеси, обществените поръчки, строителната координация и работата със сдружения на собствениците." />
      <section className="container contentTwoColumns">
        <InfoPanel title="Как работим">
          <p>Подхождаме организирано към всеки проект — анализираме необходимата документация, проследяваме административните стъпки и съдействаме за навременното изпълнение на процеса.</p>
          <ul className="checkList"><ListItem text="Ясна комуникация" /><ListItem text="Коректна документация" /><ListItem text="Съдействие на всеки етап" /></ul>
        </InfoPanel>
        <InfoPanel title="Подходящо за">
          <p>Фирми, инвеститори, строителни компании, възложители, домоуправители на етажни собствености и сдружения на собствениците, които търсят надежден партньор за административна подкрепа, проектна координация и управление на документация.</p>
          <button className="primaryBtn dark" onClick={() => goToPage('contacts')}>Свържете се с нас <ArrowRight size={18} /></button>
        </InfoPanel>
      </section>
    </>
  );
}

function ServicesPage({ goToPage }) {
  return (
    <>
      <SimpleHero heroClass="heroServices" eyebrow="Услуги" title="Консултантски услуги в сферата на обществените поръчки и строителството" text="Професионална подкрепа при подготовка на документация за участие в обществени поръчки по ЗОП, включително ЕЕДОП, технически и ценови предложения, работни програми, линейни графици, остойностяване на количествени сметки, анализи на единични цени по СЕК и административна координация по време на строителството." />
      <section className="wideContainer servicesCardsSection">
        <ServiceCard icon={<Landmark />} title="Обществени поръчки" text="Подготовка на документация за участие в обществени поръчки съгласно изискванията на тръжната документация и техническата спецификация." />
        <ServiceCard icon={<FileText />} title="Документация" text="Изготвяне на ЕЕДОП, технически и ценови предложения, работни програми и линейни графици." />
        <ServiceCard icon={<Calculator />} title="КСС и анализи на единични цени" text="Остойностяване на количествено-стойностни сметки, подробни количествени сметки и анализи на единични цени за видове СМР." />
        <ServiceCard icon={<HardHat />} title="Строителство" text="Project Management, административна координация и управление на документация по време на строителни и енергийни проекти." />
      </section>
      <section className="container contentTwoColumns withBottomPadding">
        <InfoPanel title="Обхват на услугите">
          <ul className="checkList"><ListItem text="Попълване на ЕЕДОП" /><ListItem text="Изготвяне на технически предложения" /><ListItem text="Изготвяне на ценови предложения" /><ListItem text="Работни програми и линейни графици" /><ListItem text="Остойностяване на количествени сметки" /><ListItem text="Изготвяне на анализи на единични цени за СМР" /></ul>
        </InfoPanel>
        <InfoPanel title="Строителна координация">
          <ul className="checkList"><ListItem text="Координация между участниците" /><ListItem text="Проследяване на строителния процес" /><ListItem text="Организиране на технически контрол" /><ListItem text="Съдействие до завършване на обекта" /><ListItem text="Подкрепа при въвеждане в експлоатация" /></ul>
          <button className="primaryBtn dark" onClick={() => goToPage('contacts')}>Подай запитване <ArrowRight size={18} /></button>
        </InfoPanel>
      </section>
    </>
  );
}

function RenovationPage({ goToPage }) {
  return (
    <>
      <SimpleHero heroClass="heroRenovation" eyebrow="Саниране" title="Съдействие при програми за енергийна ефективност" text="Организация и административна координация на процеси, свързани със сдружения на собствениците, подготовка на документация и проследяване на процедури по енергийна ефективност." />
      <section className="wideContainer renovationGrid">
        <InfoPanel title="За сгради и етажна собственост"><p>Организираме процеса по събиране на необходимата информация и документация за етажната собственост, подготовката на процедурата по учредяване на сдружение на собствениците и административното съдействие при неговото вписване.</p><p>Съдействаме на сдруженията на собствениците при подготовка на документация и кандидатстване по програми за енергийна ефективност.</p></InfoPanel>
        <InfoPanel title="Документация и административно съдействие"><p>Подготвяме и организираме необходимата документация за учредяване на сдружения на собствениците и участието им в процедури по енергийна ефективност.</p></InfoPanel>
        <InfoPanel title="Проследяване"><p>Поддържаме ясен и структуриран процес чрез проследяване на срокове, документация и последователност на действията.</p></InfoPanel>
      </section>
      <section className="container ctaPanel"><h2>Имате сграда за регистрация или саниране?</h2><p>Изпратете информацията чрез формата и ще се свържем с вас.</p><button className="primaryBtn" onClick={() => goToPage('documents')}>Качи документи <UploadCloud size={18} /></button></section>
    </>
  );
}

function DocumentsPage() {
  return (
    <>
      <SimpleHero heroClass="heroDocuments" eyebrow="Документи" title="Качване на документи и регистрация на сгради" text="Изпратете информация за сградата, лице за контакт и прикачете необходимите документи за стартиране на административната процедура." />
      <section className="container documentPageGrid">
        <div>
          <SectionTitle eyebrow="Списък" title="Необходими документи" />
          <RequiredDocuments />
          <div className="privacyNote"><ShieldCheck /><p>При обработка на нотариални актове, лични данни, фактури и телефони е необходим контролиран достъп и ясна политика за поверителност.</p></div>
        </div>
        <div className="formWrapper"><RegistrationForm /></div>
      </section>
    </>
  );
}

function ContactsPage() {
  return (
    <>
      <SimpleHero heroClass="heroContacts" eyebrow="Контакти" title="Свържете се с Констела Контрол" text="За консултантски услуги, обществени поръчки, строителство, сдружения на собствениците или регистрация на сгради." />
      <section className="container contactsPageGrid">
        <div className="contactInfoCard"><SectionTitle eyebrow="Данни" title="Контакти" /><ContactRows /></div>
        <div className="mapCard"><iframe title="Констела Контрол location map" src={embedMapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </section>
    </>
  );
}

function RegistrationForm({ compact = false }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [toast, setToast] = useState(null);

  function showToast(type, title, message) {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 4500);
  }

  function updateFileInput(files) {
    const fileInput = document.querySelector('input[name="documents"]');
    if (!fileInput) return;
    const dataTransfer = new DataTransfer();
    files.forEach((file) => dataTransfer.items.add(file));
    fileInput.files = dataTransfer.files;
  }

  function handleFilesChange(event) {
    const newFiles = Array.from(event.target.files || []);
    setSelectedFiles((currentFiles) => {
      const combinedFiles = [...currentFiles, ...newFiles];
      const uniqueFiles = combinedFiles.filter((file, index, self) => index === self.findIndex((other) => other.name === file.name && other.size === file.size && other.lastModified === file.lastModified));
      updateFileInput(uniqueFiles);
      return uniqueFiles;
    });
  }

  function removeFile(indexToRemove) {
    const updatedFiles = selectedFiles.filter((_, index) => index !== indexToRemove);
    setSelectedFiles(updatedFiles);
    updateFileInput(updatedFiles);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setToast(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const files = formData.getAll('documents');

    try {
      const filesAsBase64 = await Promise.all(files.filter((file) => file && file.size > 0).map((file) => fileToBase64(file)));
      const payload = {
        address: formData.get('address'),
        contactPerson: formData.get('contactPerson'),
        apartments: formData.get('apartments'),
        phone: formData.get('phone'),
        notes: formData.get('notes'),
        files: filesAsBase64,
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      showToast('success', 'Заявката е изпратена успешно', 'Получихме данните и прикачените файлове. Ще се свържем с посоченото лице за контакт.');
      form.reset();
      setSelectedFiles([]);
    } catch (error) {
      console.error(error);
      showToast('error', 'Възникна грешка', 'Заявката не беше изпратена. Моля, проверете връзката и опитайте отново.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {isSubmitting && <SubmittingOverlay />}
      {toast && <Toast type={toast.type} title={toast.title} message={toast.message} onClose={() => setToast(null)} />}
      <form className={compact ? 'uploadForm compactForm' : 'uploadForm'} onSubmit={handleSubmit}>
        {!compact && <h2>Форма за регистрация</h2>}
        <div className="fieldsGrid">
          <Field label="Адрес на сградата" name="address" placeholder="гр. София, ул. ..." required />
          <Field label="Лице за контакт" name="contactPerson" placeholder="Име и фамилия" required />
          <Field label="Брой апартаменти" name="apartments" placeholder="Напр. 48" type="number" min="1" required />
          <Field label="Телефон" name="phone" placeholder="+359 ..." required />
        </div>
        <label className="field full"><span>Допълнителна информация</span><textarea name="notes" rows={compact ? '3' : '4'} placeholder="Кратко описание, особености, предпочитан час за контакт..." /></label>
        <label className={selectedFiles.length > 0 ? 'uploadBox uploadBoxActive' : 'uploadBox'}>
          <UploadCloud size={40} />
          <strong>{selectedFiles.length > 0 ? `${selectedFiles.length} избран${selectedFiles.length === 1 ? ' файл' : 'и файла'}` : 'Плъзнете файловете тук или кликнете, за да изберете'}</strong>
          <small>PDF, JPG, PNG, DOC, DOCX</small>
          <input name="documents" type="file" multiple onChange={handleFilesChange} />
        </label>
        {selectedFiles.length > 0 && <SelectedFiles files={selectedFiles} removeFile={removeFile} />}
        <label className="checkboxRow"><input type="checkbox" required /><span>Съгласен/на съм предоставените от мен данни и документи да бъдат обработвани за целите на разглеждане на заявката.</span></label>
        <button className="primaryBtn submitBtn" type="submit" disabled={isSubmitting}>{isSubmitting ? <><Loader2 size={18} className="spinIcon" /> Изпращане...</> : <>Изпрати файлове <ArrowRight size={18} /></>}</button>
      </form>
    </>
  );
}

function SelectedFiles({ files, removeFile }) {
  return (
    <div className="selectedFiles"><div className="selectedFilesHeader"><strong>Прикачени файлове</strong><span>{files.length} файла</span></div><div className="selectedFilesList">{files.map((file, index) => <div className="selectedFileItem" key={`${file.name}-${index}`}><div><p>{file.name}</p><small>{formatFileSize(file.size)}</small></div><button type="button" onClick={() => removeFile(index)} aria-label="Премахни файл"><Trash2 size={16} /></button></div>)}</div></div>
  );
}

function RequiredDocuments() {
  const docs = ['Нотариални актове или други документи за собственост', 'Списък и информация за собствениците в сградата', 'Фактури за електроенергия или други налични документи', 'Данни за лице за контакт и представител на етажната собственост'];
  return <div className="requiredDocsGrid">{docs.map((doc) => <div className="requiredDoc" key={doc}><CheckCircle2 /><span>{doc}</span></div>)}</div>;
}

function ProcessSteps() {
  const steps = [
    { icon: <ClipboardList />, title: 'Анализ и оценка', text: 'Анализираме вашия случай и предлагаме най-доброто решение.' },
    { icon: <Users />, title: 'Подготовка на документи', text: 'Изготвяме необходимите документи и заявления.' },
    { icon: <Landmark />, title: 'Съгласуване и подаване', text: 'Подаваме и съгласуваме документите към съответните институции.' },
    { icon: <ClipboardCheck />, title: 'Изпълнение и координация', text: 'Координираме изпълнението и следим за резултат.' },
    { icon: <CheckCircle2 />, title: 'Успешен резултат', text: 'Гарантираме качество и прозрачност във всяка стъпка.' },
  ];
  return <div className="processSteps">{steps.map((step, index) => <div className="processStep" key={step.title}><div className="stepCircle">{index + 1}</div><div className="processIcon">{step.icon}</div><h3>{step.title}</h3><p>{step.text}</p>{index < steps.length - 1 && <span className="stepArrow">→</span>}</div>)}</div>;
}

function SimpleHero({ eyebrow, title, text, heroClass = '' }) {
  return (
    <section className={`simpleHero ${heroClass}`.trim()}>
      <div className="container">
        <p className="heroBadge smallBadge">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title }) { return <div className="sectionTitle"><span>{eyebrow}</span><h2>{title}</h2></div>; }
function InfoPanel({ title, children }) { return <article className="infoPanel"><h2>{title}</h2>{children}</article>; }
function ServiceCard({ icon, title, text }) { return <article className="serviceCard"><div className="serviceIcon">{icon}</div><h3>{title}</h3><p>{text}</p></article>; }
function Field({ label, ...props }) { return <label className="field"><span>{label}</span><input {...props} /></label>; }
function ListItem({ text }) { return <li><CheckCircle2 size={19} /><span>{text}</span></li>; }

function ContactRows() {
  return <div className="contactRows"><a href={mapUrl} target="_blank" rel="noreferrer"><MapPin /> <span>{CONTACTS.address}</span><ExternalLink size={16} /></a><a href={CONTACTS.phoneHref}><Phone /> <span>{CONTACTS.phone}</span></a><a href={CONTACTS.emailHref}><Mail /> <span>{CONTACTS.email}</span></a></div>;
}

function SubmittingOverlay() { return <div className="submittingOverlay"><div className="submittingCard"><Loader2 className="submittingSpinner" size={44} /><h3>Изпращане на заявката</h3><p>Моля, изчакайте. Файловете се качват и данните се записват.</p></div></div>; }

function Toast({ type, title, message, onClose }) {
  const isSuccess = type === 'success';
  return <div className={isSuccess ? 'toast toastSuccess' : 'toast toastError'}><div className="toastIcon">{isSuccess ? <CircleCheck size={24} /> : <CircleAlert size={24} />}</div><div className="toastContent"><strong>{title}</strong><p>{message}</p></div><button type="button" className="toastClose" onClick={onClose}><X size={18} /></button></div>;
}

function Footer({ goToPage }) {
  return <footer className="footer"><div className="wideContainer footerGrid"><div><img src="/logo.png" alt="Констела Контрол" /><strong>Констела Контрол</strong><p>Административни и консултантски услуги</p></div><nav><button onClick={() => goToPage('services')}>Услуги</button><button onClick={() => goToPage('documents')}>Необходими документи</button><button onClick={() => goToPage('contacts')}>Контакти</button></nav><div className="footerContacts"><a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a><a href={CONTACTS.emailHref}>{CONTACTS.email}</a></div></div></footer>;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, type: file.type, size: file.size, content: reader.result.split(',')[1] });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatFileSize(size) {
  if (!size) return '0 KB';
  const sizeInKb = size / 1024;
  if (sizeInKb < 1024) return `${sizeInKb.toFixed(1)} KB`;
  return `${(sizeInKb / 1024).toFixed(2)} MB`;
}

createRoot(document.getElementById('root')).render(<App />);
