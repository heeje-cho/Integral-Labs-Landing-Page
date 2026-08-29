export interface LegalSection {
  readonly heading: string;
  readonly level?: 2 | 3;
  readonly paragraphs: readonly string[];
  readonly items?: readonly string[];
}

export interface LegalDocument {
  readonly title: string;
  readonly effectiveDate: string;
  readonly introduction: readonly string[];
  readonly sections: readonly LegalSection[];
}

export const privacyDocument: LegalDocument = {
  title: "Privacy Policy",
  effectiveDate: "August 29, 2026",
  introduction: [
    "INTEGRAL LABORATORIES, INC. (“Integral,” “we,” “us,” or “our”) provides software and artificial-intelligence tools for laboratory workflows, automation, and instrument operations. This Privacy Policy explains how we collect, use, disclose, and protect personal information through integrallab.io, app.integrallab.io, and related Integral services (collectively, the “Service”).",
  ],
  sections: [
    {
      heading: "Information we collect",
      paragraphs: [],
    },
    {
      heading: "Account information",
      level: 3,
      paragraphs: [
        "When you create an account, we may collect your name, email address, profile image, organization, workspace membership, authentication identifiers, and related account information.",
      ],
    },
    {
      heading: "Google Sign-In information",
      level: 3,
      paragraphs: [
        "If you choose “Continue with Google,” Google provides us with the information you authorize, which may include your name, email address, profile image, and a unique Google account identifier.",
        "We use this information to authenticate you, create or connect your Integral account, display your account information, maintain your session, prevent fraud and abuse, and provide support.",
        "Google Sign-In does not give Integral access to the contents of your Gmail, Google Drive, Google Calendar, Google Contacts, or other Google services. We do not sell Google user data or use it for advertising. We share Google user data only with service providers needed to authenticate, secure, and operate the Service; when required by law; or with your consent.",
        "You can revoke Integral’s Google access through your Google Account permissions. Revoking access prevents future authentication through that connection but does not automatically delete information already stored in your Integral account. To request account deletion, contact us at heeje@integrallab.io.",
      ],
    },
    {
      heading: "Customer content",
      level: 3,
      paragraphs: [
        "We collect information that you or your organization submit to the Service. This may include prompts, conversations, laboratory protocols, documents, files, instrument configurations, instrument logs, generated outputs, feedback, and related technical information.",
      ],
    },
    {
      heading: "Usage and technical information",
      level: 3,
      paragraphs: [
        "We may automatically collect your IP address, browser and device information, timestamps, pages and features used, authentication events, diagnostic information, and security logs. We use cookies and similar technologies for authentication, security, preferences, and Service operation.",
      ],
    },
    {
      heading: "Communications",
      level: 3,
      paragraphs: [
        "We collect information you provide when you contact us for support, request information, participate in product research, or otherwise communicate with Integral.",
      ],
    },
    {
      heading: "How we use information",
      paragraphs: ["We use personal information to:"],
      items: [
        "Provide, maintain, and secure the Service.",
        "Authenticate users and manage accounts and organizations.",
        "Process requests and generate requested outputs.",
        "Communicate about the Service and provide support.",
        "Diagnose errors, prevent abuse, and comply with legal obligations.",
      ],
    },
    {
      heading: "Artificial-intelligence processing",
      paragraphs: [
        "The Service may send customer content to third-party artificial-intelligence model providers to generate responses or perform features requested by users. These providers process the information as service providers supporting Integral. Do not submit information that you or your organization are not authorized to provide.",
      ],
    },
    {
      heading: "How we disclose information",
      paragraphs: [
        "We may disclose information to service providers that perform authentication, cloud hosting, data storage, security, monitoring, communications, customer support, or artificial-intelligence processing for us.",
        "If your account belongs to an organization, authorized administrators and collaborators within that organization may access account information and customer content according to their permissions.",
        "We may also disclose information when required by law, to protect users or the Service, in connection with a merger, financing, acquisition, reorganization, or sale of assets, or when you direct us to disclose it.",
        "We do not sell personal information or share it for cross-context behavioral advertising.",
      ],
    },
    {
      heading: "Data retention and deletion",
      paragraphs: [
        "We retain personal information for as long as needed to provide the Service, maintain legitimate business and security records, resolve disputes, enforce agreements, and meet legal obligations.",
        "When an account or customer content is deleted, we remove or de-identify the information within a commercially reasonable period unless we must retain it for legal, security, fraud-prevention, or backup purposes. Backup copies may remain until they are overwritten through normal retention cycles.",
        "To request access, correction, export, or deletion of your personal information, email heeje@integrallab.io. We may verify your identity before completing a request.",
      ],
    },
    {
      heading: "Organization accounts",
      paragraphs: [
        "If an employer or other organization provides your account, that organization may control the account and its associated content. The organization’s agreement with Integral and its own privacy practices may also apply.",
      ],
    },
    {
      heading: "Data security",
      paragraphs: [
        "We use administrative, technical, and organizational safeguards designed to protect personal information. No system can guarantee absolute security, and you remain responsible for protecting your account credentials.",
      ],
    },
    {
      heading: "International processing",
      paragraphs: [
        "Integral and its service providers may process information in the United States and other countries. Those countries may have data-protection laws that differ from the laws where you live.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "The Service is intended for business and professional users. It is not directed to children under 18, and we do not knowingly collect personal information from children under 18.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this Privacy Policy as the Service or applicable requirements change. We will update the effective date and provide additional notice when required by law.",
      ],
    },
    {
      heading: "Contact us",
      paragraphs: [
        "For privacy questions or requests, contact:",
        "INTEGRAL LABORATORIES, INC.",
        "Email: heeje@integrallab.io",
        "Website: https://integrallab.io",
      ],
    },
  ],
};

export const termsDocument: LegalDocument = {
  title: "Terms of Service",
  effectiveDate: "August 29, 2026",
  introduction: [
    "These Terms of Service (“Terms”) govern your access to and use of the websites, applications, software, and related services provided by INTEGRAL LABORATORIES, INC. (“Integral,” “we,” “us,” or “our”), including integrallab.io and app.integrallab.io (collectively, the “Service”).",
    "If you use the Service on behalf of an organization, you represent that you have authority to bind that organization to these Terms. “You” then refers to both you and the organization.",
    "If you or your organization have a separate written agreement with Integral, that agreement controls where it conflicts with these Terms.",
  ],
  sections: [
    {
      heading: "Eligibility and accounts",
      paragraphs: [
        "You must be at least 18 years old and legally capable of entering into these Terms. You must provide accurate account information, protect your credentials, and promptly notify us of suspected unauthorized access.",
        "You are responsible for activity performed through your account. You may not share an account in a way that bypasses user limits, security controls, or access permissions.",
      ],
    },
    {
      heading: "The Service",
      paragraphs: [
        "Integral provides software and artificial-intelligence tools for laboratory workflows, protocols, automation, instruments, and related operations. We may modify, improve, suspend, or discontinue features over time.",
        "Features identified as beta, preview, experimental, or evaluation features may change or stop operating without notice and may contain additional errors.",
      ],
    },
    {
      heading: "Laboratory and instrument safety",
      paragraphs: [
        "The Service supports human decision-making. It does not replace professional scientific, engineering, regulatory, or safety judgment.",
        "Artificial-intelligence outputs, generated protocols, code, instructions, calculations, and instrument commands may be incomplete, inaccurate, or unsafe. Before using an output, you must independently review, test, validate, and approve it for your equipment, labware, reagents, environment, and intended use.",
        "You are responsible for maintaining qualified supervision, standard operating procedures, physical safety controls, instrument interlocks, backups, emergency procedures, and compliance with applicable laws and laboratory requirements.",
        "Do not use unvalidated Service output for clinical diagnosis, patient care, emergency decisions, or any other use where an error could reasonably cause death, personal injury, environmental damage, or substantial property damage.",
      ],
    },
    {
      heading: "Customer content",
      paragraphs: [
        "You retain ownership of information, files, prompts, protocols, instrument data, and other material you submit to the Service (“Customer Content”).",
        "You grant Integral a limited, non-exclusive license to host, copy, transmit, process, display, and otherwise use Customer Content only as needed to provide, secure, maintain, and support the Service and comply with law.",
        "You represent that you have all rights and permissions required to submit Customer Content and allow Integral to process it.",
        "Unless a separate written agreement expressly permits it, do not submit protected health information, personal information about children, export-controlled technical data, or other information requiring specialized regulatory handling.",
      ],
    },
    {
      heading: "Artificial-intelligence outputs",
      paragraphs: [
        "The Service may use third-party artificial-intelligence providers to process Customer Content and generate outputs. Outputs may resemble material generated for other users and may not be unique.",
        "To the extent permitted by law and subject to third-party rights, you may use outputs generated for you. You remain responsible for reviewing outputs and determining whether their use is lawful, accurate, safe, and appropriate.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: [
        "You may not use the Service to violate the law or another person’s rights; introduce malware or harmful code; gain unauthorized access to systems, accounts, laboratories, or instruments; interfere with the Service; bypass usage or security controls; or create an unreasonable safety risk.",
        "You may not reverse engineer or attempt to extract source code from the Service except where applicable law expressly permits it.",
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "The Service may integrate with third-party identity providers, cloud services, model providers, instruments, or software. Your use of those services may be governed by separate terms and privacy policies. Integral is not responsible for third-party services outside our control.",
      ],
    },
    {
      heading: "Integral property",
      paragraphs: [
        "Integral and its licensors own the Service, including its software, design, documentation, trademarks, and related intellectual property. These Terms do not transfer ownership of the Service to you.",
        "If you provide feedback or suggestions, you grant Integral permission to use them without restriction or compensation.",
      ],
    },
    {
      heading: "Fees",
      paragraphs: [
        "Some Service features may require payment. Pricing, subscription periods, usage limits, and payment terms shown during purchase or in an order form become part of these Terms. Except where required by law or stated in an applicable order form, fees are non-refundable.",
      ],
    },
    {
      heading: "Suspension and termination",
      paragraphs: [
        "You may stop using the Service at any time. We may suspend or terminate access if you materially violate these Terms, create a security or safety risk, fail to pay applicable fees, or use the Service unlawfully.",
        "Following termination, provisions that by their nature should survive will remain effective, including ownership, disclaimers, limits of liability, indemnification, and dispute provisions.",
      ],
    },
    {
      heading: "Disclaimers",
      paragraphs: [
        "To the fullest extent permitted by law, the Service and all outputs are provided “as is” and “as available.” Integral disclaims all warranties, whether express, implied, or statutory, including warranties of merchantability, fitness for a particular purpose, title, non-infringement, accuracy, availability, and safety.",
        "Integral does not warrant that the Service or any output will be error-free, uninterrupted, complete, accurate, or suitable for a particular laboratory procedure, instrument, regulatory requirement, or scientific result.",
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by law, Integral and its officers, employees, affiliates, and suppliers will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for lost profits, data, goodwill, business opportunities, scientific work, materials, or equipment.",
        "Integral’s total liability arising from or related to the Service will not exceed the greater of $100 or the amount you paid Integral for the Service during the 12 months before the event giving rise to the claim.",
        "Some jurisdictions do not allow certain exclusions or limitations, so portions of this section may not apply to you.",
      ],
    },
    {
      heading: "Indemnification",
      paragraphs: [
        "If you use the Service on behalf of a business or organization, you will defend and indemnify Integral against third-party claims, losses, and expenses arising from your Customer Content, your unlawful or unsafe use of the Service, your violation of these Terms, or your violation of another person’s rights.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "Delaware law governs these Terms without regard to conflict-of-law principles. The state and federal courts located in Delaware will have exclusive jurisdiction over disputes arising from these Terms or the Service, and you consent to their jurisdiction.",
      ],
    },
    {
      heading: "Changes to these Terms",
      paragraphs: [
        "We may update these Terms as the Service or applicable requirements change. We will update the effective date and provide additional notice when required. Continued use of the Service after updated Terms take effect constitutes acceptance of the updated Terms.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "INTEGRAL LABORATORIES, INC.",
        "Email: heeje@integrallab.io",
        "Website: https://integrallab.io",
      ],
    },
  ],
};
