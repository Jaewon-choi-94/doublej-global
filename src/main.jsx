import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const COMPANY = {
  legalName: 'Double J Global Pte. Ltd.',
  tradingName: 'Double J Global',
  uen: '202526120C',
  address: '2 Venture Drive, #19-21 Vision Exchange, Singapore 608526',
  website: 'https://www.doublej-global.com',
  supportEmail: 'support@doublej-global.com',
  legalEmail: 'legal@doublej-global.com',
  privacyEmail: 'privacy@doublej-global.com',
  phone: '+65 6390 4781',
  updated: '24 June 2026'
};

const products = [
  {
    name: 'Bali Free WiFi',
    status: 'Available',
    summary:
      'A digital operations suite for tourism, hospitality, and local service partners that need branded access pages, user notices, campaign pages, and partner workflow support.',
    features: [
      'Landing page and access-flow configuration',
      'Local campaign and service notice pages',
      'Partner onboarding and support workflow',
      'Usage, activation, and service-delivery records'
    ],
    billing: 'Monthly, annual, or project-based service order'
  },
  {
    name: 'SDSeniorDevBench',
    status: 'Available',
    summary:
      'A software evaluation and workflow tool for teams that need structured technical review, senior developer benchmarking, and delivery-readiness documentation.',
    features: [
      'Structured technical assessment workflow',
      'Project review and scoring templates',
      'Delivery-readiness reports',
      'Admin access for business teams'
    ],
    billing: 'Subscription or fixed-scope business package'
  },
  {
    name: 'Business Automation Suite',
    status: 'Private onboarding',
    summary:
      'A set of lightweight SaaS tools for customer intake, internal approval workflows, digital service activation, and audit-ready operating records.',
    features: [
      'Customer intake and approval tracking',
      'Service activation logs',
      'Internal task and status management',
      'Documented support and delivery evidence'
    ],
    billing: 'Quoted after onboarding'
  },
  {
    name: 'APAC Localization Toolkit',
    status: 'Private onboarding',
    summary:
      'Digital localization support for companies preparing product pages, service notices, and customer-facing materials across APAC markets.',
    features: [
      'Localized service pages',
      'Customer notice templates',
      'Market-specific onboarding copy',
      'Compliance-aware wording review'
    ],
    billing: 'Project-based quote'
  }
];

const navItems = [
  ['/', 'Home'],
  ['/products', 'Products'],
  ['/pricing', 'Pricing'],
  ['/compliance', 'Compliance'],
  ['/contact', 'Contact']
];

const legalItems = [
  ['/terms', 'Terms of Service'],
  ['/privacy', 'Privacy Policy'],
  ['/refund', 'Refund Policy'],
  ['/acceptable-use', 'Acceptable Use Policy'],
  ['/security', 'Security & Compliance']
];

function navigateTo(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleNav(href) {
  return (event) => {
    event.preventDefault();
    navigateTo(href);
  };
}

function App() {
  const [path, setPath] = React.useState(window.location.pathname);

  React.useEffect(() => {
    const onRoute = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onRoute);
    return () => window.removeEventListener('popstate', onRoute);
  }, []);

  const normalized = path.replace(/\/+$/, '') || '/';

  let page = <Home />;
  if (normalized === '/products') page = <Products />;
  if (normalized === '/pricing') page = <Pricing />;
  if (normalized === '/compliance') page = <Compliance />;
  if (normalized === '/contact') page = <Contact />;
  if (normalized === '/terms') page = <Terms />;
  if (normalized === '/privacy') page = <Privacy />;
  if (normalized === '/refund') page = <Refund />;
  if (normalized === '/acceptable-use') page = <AcceptableUse />;
  if (normalized === '/security') page = <Security />;

  return (
    <div>
      <Header activePath={normalized} />
      <main>{page}</main>
      <Footer />
    </div>
  );
}

function Header({ activePath }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" onClick={handleNav('/')}>
        <span className="brand-mark">DJ</span>
        <span>
          <strong>{COMPANY.tradingName}</strong>
          <small>APAC SaaS & Digital Services</small>
        </span>
      </a>

      <nav>
        {navItems.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className={activePath === href ? 'active' : ''}
            onClick={handleNav(href)}
          >
            {label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href={`mailto:${COMPANY.supportEmail}?subject=Service%20Inquiry`}>
        Contact
      </a>
    </header>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Singapore-based SaaS and digital service operator</p>
          <h1>We operate practical software products for APAC business workflows.</h1>
          <p className="hero-text">
            Double J Global develops, operates, and sells access to SaaS products, digital tools,
            and business automation services for corporate and professional users across APAC.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="/products" onClick={handleNav('/products')}>View Products</a>
            <a className="button secondary" href="/compliance" onClick={handleNav('/compliance')}>Compliance Overview</a>
          </div>
        </div>

        <div className="hero-card">
          <h2>What we provide</h2>
          <ul>
            <li>SaaS access and digital service packages</li>
            <li>Business workflow and automation tools</li>
            <li>Customer onboarding and service activation</li>
            <li>Support, delivery records, and operating documentation</li>
          </ul>
        </div>
      </section>

      <section className="trust-strip">
        <div>
          <strong>Registered in Singapore</strong>
          <span>UEN {COMPANY.uen}</span>
        </div>
        <div>
          <strong>Direct service seller</strong>
          <span>Invoices issued by {COMPANY.legalName}</span>
        </div>
        <div>
          <strong>Business customers</strong>
          <span>APAC-focused SaaS and digital services</span>
        </div>
      </section>

      <SectionHeader
        eyebrow="Products"
        title="A focused portfolio of SaaS and digital services"
        text="Each product is sold as software access, managed digital service access, or a fixed-scope business service package."
      />
      <ProductGrid />

      <section className="split-section">
        <div>
          <p className="eyebrow">Operating model</p>
          <h2>Clear product sales, clear delivery records.</h2>
          <p>
            Customers purchase a specific digital service package from Double J Global. After
            onboarding or order confirmation, we activate access, provide service instructions, and
            maintain billing, support, and delivery records.
          </p>
        </div>
        <div className="process-list">
          <Step number="01" title="Customer inquiry" text="We confirm the requested product, service scope, billing details, and business use case." />
          <Step number="02" title="Service order" text="The customer receives a service order, invoice, or checkout page for the selected SaaS package." />
          <Step number="03" title="Access activation" text="Access, configuration, or service delivery begins after payment and onboarding checks where required." />
          <Step number="04" title="Support and records" text="We retain invoice, payment, support, access, and delivery records for operational and compliance review." />
        </div>
      </section>

      <section className="cta-panel">
        <div>
          <p className="eyebrow">For payment, banking, and partner review</p>
          <h2>Compliance documents are available on request.</h2>
          <p>
            We maintain customer terms, privacy policy, refund policy, acceptable use rules,
            security controls, onboarding records, and transaction evidence for relevant service
            relationships.
          </p>
        </div>
        <a className="button primary" href={`mailto:${COMPANY.legalEmail}?subject=Compliance%20Document%20Request`}>
          Request Documents
        </a>
      </section>
    </>
  );
}

function Products() {
  return (
    <PageShell
      eyebrow="Products"
      title="SaaS products and digital service packages"
      text="Double J Global provides software access and related digital services directly to customers. Availability may vary by country, customer profile, and onboarding requirements."
    >
      <ProductGrid />
      <div className="note-box">
        <strong>Product availability.</strong> Some products are available only through private
        onboarding or written service orders. We do not present unavailable products as active
        checkout products.
      </div>
    </PageShell>
  );
}

function Pricing() {
  return (
    <PageShell
      eyebrow="Pricing"
      title="Transparent service-order based pricing"
      text="Pricing depends on product, number of seats, service scope, support level, and contract term. Final pricing is confirmed before payment."
    >
      <div className="pricing-grid">
        <PriceCard
          title="Starter"
          price="From SGD 490 / month"
          text="For small teams or single-product access."
          items={['Product access', 'Standard onboarding', 'Email support', 'Monthly invoice available']}
        />
        <PriceCard
          title="Business"
          price="From SGD 1,500 / month"
          text="For multi-user business workflows and managed setup."
          items={['Team access', 'Configuration support', 'Delivery records', 'Priority support']}
        />
        <PriceCard
          title="Project"
          price="Custom quote"
          text="For fixed-scope digital service delivery or private onboarding."
          items={['Written service order', 'Defined deliverables', 'Milestone records', 'Custom support scope']}
        />
      </div>

      <div className="note-box">
        Prices are indicative and may differ by product, customer location, taxes, payment method,
        service scope, and written agreement. We confirm all charges before payment.
      </div>
    </PageShell>
  );
}

function Compliance() {
  return (
    <PageShell
      eyebrow="Compliance"
      title="A direct digital service sales model"
      text="Our customer-facing business is the sale of SaaS access and digital service packages. We use authorized third-party processors for payment acceptance and maintain records for onboarding, billing, support, and service delivery."
    >
      <div className="compliance-grid">
        <InfoCard title="Customer onboarding">
          <p>
            We may collect customer identity, company, billing, and service-purpose information
            depending on the product, transaction size, risk indicators, and partner requirements.
          </p>
        </InfoCard>
        <InfoCard title="Billing and records">
          <p>
            Invoices, receipts, payment confirmations, support records, service activation logs,
            and delivery evidence are retained for operational, tax, dispute, and compliance purposes.
          </p>
        </InfoCard>
        <InfoCard title="Data protection">
          <p>
            Personal data is collected only for legitimate purposes such as service delivery, billing,
            support, fraud prevention, compliance review, and legal obligations.
          </p>
        </InfoCard>
        <InfoCard title="Restricted activities">
          <p>
            We do not offer payment facilitation, merchant acquiring, remittance, e-wallets,
            e-money issuance, cryptocurrency exchange, custody, brokerage, or investment services.
          </p>
        </InfoCard>
      </div>

      <div className="legal-panel">
        <h2>Legal and policy pages</h2>
        <div className="legal-links">
          {legalItems.map(([href, label]) => (
            <a key={href} href={href} onClick={handleNav(href)}>{label}</a>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function Contact() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Contact Double J Global"
      text="For product inquiries, billing questions, compliance requests, or privacy matters, use the official contact details below."
    >
      <div className="contact-grid">
        <InfoCard title="Product and support">
          <p><a href={`mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a></p>
          <p>Use this address for product access, service support, billing questions, and onboarding.</p>
        </InfoCard>
        <InfoCard title="Legal and compliance">
          <p><a href={`mailto:${COMPANY.legalEmail}`}>{COMPANY.legalEmail}</a></p>
          <p>Use this address for payment partner review, banking review, legal notices, and compliance documentation.</p>
        </InfoCard>
        <InfoCard title="Privacy">
          <p><a href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</a></p>
          <p>Use this address for personal data access, correction, deletion, or privacy questions.</p>
        </InfoCard>
      </div>

      <div className="company-record">
        <h2>Company details</h2>
        <p><strong>Legal name:</strong> {COMPANY.legalName}</p>
        <p><strong>UEN:</strong> {COMPANY.uen}</p>
        <p><strong>Registered address:</strong> {COMPANY.address}</p>
        <p><strong>Website:</strong> {COMPANY.website}</p>
      </div>
    </PageShell>
  );
}

function Terms() {
  return (
    <LegalPage title="Terms of Service">
      <LegalSection title="1. Company and scope">
        <p>
          These Terms of Service govern access to and use of SaaS products, digital tools,
          subscriptions, service packages, websites, and related services provided by {COMPANY.legalName}.
          By purchasing, accessing, or using our services, you agree to these Terms.
        </p>
      </LegalSection>
      <LegalSection title="2. Services">
        <p>
          We provide software access, digital workflow tools, business automation services,
          localized digital service pages, and related support. The exact scope, term, pricing,
          deliverables, and support level may be specified in a product page, invoice, service order,
          proposal, checkout page, or written agreement.
        </p>
      </LegalSection>
      <LegalSection title="3. Orders, billing, and payment">
        <p>
          Fees are due as stated on the relevant invoice, checkout page, service order, or written
          agreement. Payments may be processed by authorized third-party payment processors.
          Taxes, bank fees, foreign exchange costs, or payment method charges may apply.
        </p>
      </LegalSection>
      <LegalSection title="4. Service access and usage allocations">
        <p>
          Some products may include seats, usage limits, vouchers, allocations, or service credits
          solely for access to the relevant digital service. These are not cash, not stored value,
          not e-money, not a wallet balance, not transferable for monetary value, and not redeemable
          for cash, cryptocurrency, financial assets, or third-party payouts.
        </p>
      </LegalSection>
      <LegalSection title="5. Customer responsibilities">
        <p>
          Customers must use the services only for lawful purposes, provide accurate information,
          keep login credentials secure, comply with applicable laws, and avoid activity that may
          harm our systems, customers, partners, payment processors, or reputation.
        </p>
      </LegalSection>
      <LegalSection title="6. Refunds and cancellations">
        <p>
          Refunds and cancellations are governed by our Refund Policy and any written agreement
          with the customer. Unless required by law or expressly agreed, digital service fees may become
          non-refundable after access, configuration, activation, or delivery begins.
        </p>
      </LegalSection>
      <LegalSection title="7. No financial services">
        <p>
          We do not provide payment facilitation, merchant acquiring, remittance, money transmission,
          e-wallets, e-money issuance, stored value accounts, cryptocurrency exchange, custody,
          brokerage, investment advice, or financial products.
        </p>
      </LegalSection>
      <LegalSection title="8. Governing law">
        <p>
          These Terms are governed by the laws of Singapore, subject to any mandatory consumer
          protection laws that may apply in the customer’s jurisdiction.
        </p>
      </LegalSection>
      <LegalSection title="9. Contact">
        <p>Questions may be sent to <a href={`mailto:${COMPANY.legalEmail}`}>{COMPANY.legalEmail}</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}

function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection title="1. Overview">
        <p>
          This Privacy Policy explains how {COMPANY.legalName} collects, uses, stores, shares,
          and protects personal data when customers visit our website, purchase services, create
          accounts, contact support, or interact with our digital services.
        </p>
      </LegalSection>
      <LegalSection title="2. Data we collect">
        <p>
          We may collect name, company name, job title, email address, phone number, billing
          information, payment confirmation data, account credentials, service usage records,
          support communications, device and log data, and documents required for customer,
          corporate, fraud, or compliance review.
        </p>
      </LegalSection>
      <LegalSection title="3. How we use data">
        <p>
          We use personal data to provide services, create and manage accounts, process orders,
          issue invoices, activate access, provide support, prevent fraud, monitor misuse, comply
          with legal obligations, respond to disputes, improve services, and communicate with customers.
        </p>
      </LegalSection>
      <LegalSection title="4. Payment data">
        <p>
          Payment card data is processed by authorized payment processors. We do not intentionally
          store full card numbers or card security codes. We may receive payment status, transaction
          references, authentication indicators, billing details, and refund or dispute information.
        </p>
      </LegalSection>
      <LegalSection title="5. Retention">
        <p>
          We retain personal data for as long as needed for service delivery, account management,
          billing, support, audit, dispute handling, tax, legal, compliance, and security purposes.
        </p>
      </LegalSection>
      <LegalSection title="6. Contact">
        <p>Privacy requests may be sent to <a href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}

function Refund() {
  return (
    <LegalPage title="Refund and Cancellation Policy">
      <LegalSection title="1. General principle">
        <p>
          We sell SaaS access, digital service packages, and business software services. Refund
          eligibility depends on the product, service order, activation status, usage, delivery stage,
          applicable law, and any written agreement with the customer.
        </p>
      </LegalSection>
      <LegalSection title="2. Before access or delivery begins">
        <p>
          If a customer requests cancellation before access is activated, configuration begins, or
          service delivery starts, we may approve cancellation and refund subject to payment processor
          fees, bank fees, taxes, foreign exchange costs, and any non-recoverable setup costs.
        </p>
      </LegalSection>
      <LegalSection title="3. After access or delivery begins">
        <p>
          Once software access, account setup, configuration, usage allocation, report generation,
          digital delivery, or project work has begun, fees are generally non-refundable unless
          required by law or expressly agreed in writing.
        </p>
      </LegalSection>
      <LegalSection title="4. Refund method">
        <p>
          Approved refunds are normally returned to the original payment method. We do not provide
          cash-out, third-party payouts, wallet transfers, cryptocurrency refunds, or unrelated
          substitute payment routes.
        </p>
      </LegalSection>
      <LegalSection title="5. Contact">
        <p>Refund questions may be sent to <a href={`mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}

function AcceptableUse() {
  return (
    <LegalPage title="Acceptable Use Policy">
      <LegalSection title="1. Purpose">
        <p>
          This Acceptable Use Policy protects our services, customers, payment processors, vendors,
          and infrastructure from unlawful, harmful, deceptive, or high-risk use.
        </p>
      </LegalSection>
      <LegalSection title="2. Prohibited activity">
        <p>
          Customers must not use our services for fraud, unauthorized access, identity abuse, malware,
          phishing, spam, harassment, intellectual property infringement, illegal content, sanctions
          evasion, money laundering, terrorist financing, or any activity that violates applicable law.
        </p>
      </LegalSection>
      <LegalSection title="3. Restricted business use">
        <p>
          Our services must not be used to operate or facilitate unlawful financial services,
          unlicensed remittance, payment facilitation, merchant acquiring, e-wallets, stored value
          services, cryptocurrency exchange or custody, gambling, counterfeit goods, or other
          prohibited activities.
        </p>
      </LegalSection>
      <LegalSection title="4. Enforcement">
        <p>
          We may reject, suspend, restrict, or terminate access if we identify prohibited use,
          suspicious activity, non-payment, inaccurate information, legal risk, payment partner risk,
          or reputational risk.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

function Security() {
  return (
    <LegalPage title="Security and Compliance Overview">
      <LegalSection title="1. Overview">
        <p>
          We maintain practical security, recordkeeping, and compliance controls suitable for a
          SaaS and digital service operator. Controls may vary depending on product, customer type,
          service scope, transaction value, and partner requirements.
        </p>
      </LegalSection>
      <LegalSection title="2. Records">
        <p>
          We retain relevant invoices, order confirmations, payment references, service activation
          logs, support records, access records, refund records, dispute evidence, and compliance
          review notes where appropriate.
        </p>
      </LegalSection>
      <LegalSection title="3. No regulated financial services">
        <p>
          Our customer-facing services are SaaS and digital service products. We do not provide
          payment facilitation, merchant acquiring, remittance, money transmission, e-wallets,
          e-money issuance, cryptocurrency exchange, custody, brokerage, or investment services.
        </p>
      </LegalSection>
      <LegalSection title="4. Compliance contact">
        <p>Review requests may be sent to <a href={`mailto:${COMPANY.legalEmail}`}>{COMPANY.legalEmail}</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}

function ProductGrid() {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.name}>
          <div className="card-top">
            <h3>{product.name}</h3>
            <span>{product.status}</span>
          </div>
          <p>{product.summary}</p>
          <ul>{product.features.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="billing">{product.billing}</p>
        </article>
      ))}
    </div>
  );
}

function SectionHeader({ eyebrow, title, text }) {
  return (
    <section className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

function PageShell({ eyebrow, title, text, children }) {
  return (
    <section className="page-shell">
      <div className="page-intro">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {children}
    </section>
  );
}

function LegalPage({ title, children }) {
  return (
    <section className="page-shell legal-page">
      <div className="page-intro">
        <p className="eyebrow">{COMPANY.legalName}</p>
        <h1>{title}</h1>
        <p>Effective date: {COMPANY.updated}</p>
      </div>
      <div className="legal-content">
        {children}
        <div className="legal-footer-note">
          <p>Company: {COMPANY.legalName}, UEN {COMPANY.uen}, {COMPANY.address}.</p>
        </div>
      </div>
    </section>
  );
}

function LegalSection({ title, children }) {
  return (
    <section className="legal-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function InfoCard({ title, children }) {
  return (
    <article className="info-card">
      <h3>{title}</h3>
      {children}
    </article>
  );
}

function Step({ number, title, text }) {
  return (
    <div className="step">
      <span>{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function PriceCard({ title, price, text, items }) {
  return (
    <article className="price-card">
      <h3>{title}</h3>
      <strong>{price}</strong>
      <p>{text}</p>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </article>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{COMPANY.legalName}</strong>
        <p>UEN {COMPANY.uen}</p>
        <p>{COMPANY.address}</p>
      </div>
      <div>
        <strong>Company</strong>
        <a href="/products" onClick={handleNav('/products')}>Products</a>
        <a href="/pricing" onClick={handleNav('/pricing')}>Pricing</a>
        <a href="/compliance" onClick={handleNav('/compliance')}>Compliance</a>
        <a href="/contact" onClick={handleNav('/contact')}>Contact</a>
      </div>
      <div>
        <strong>Legal</strong>
        {legalItems.map(([href, label]) => (
          <a key={href} href={href} onClick={handleNav(href)}>{label}</a>
        ))}
      </div>
      <div>
        <strong>Contact</strong>
        <a href={`mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a>
        <a href={`mailto:${COMPANY.legalEmail}`}>{COMPANY.legalEmail}</a>
        <a href={`mailto:${COMPANY.privacyEmail}`}>{COMPANY.privacyEmail}</a>
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
