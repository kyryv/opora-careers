// English copy – the master text from the design.
//
// *asterisks* mark the bold part of a heading; [label](privacy) links to a page.
// Fields marked TODO are still missing in the design. While a field is empty,
// the site leaves that part out. Fill it in and the section appears.
import { site } from './site.mjs';

const faq = {
  who: ['Who is Diana Harnyk?', 'Bc. Diana Harnyk is a job-search consultant in Czechia. She helps job seekers with market analysis, resume editing, job matching, fast applications and communication with HR.'],
  cost: ['How much does it cost?', 'One package costs 12,300 CZK. This is the final price. There are no other packages and no extra fees.'],
  included: ['What is included?', 'Four steps: 1 market and job-seeker analysis, 2 resume editing, 3 job matching, 4 fast applications and communication with HR departments.'],
  tryFirst: ['Can I try first?', 'Yes. Ask me about a 2-week test period on LinkedIn.'],
  noInterview: ['What if I get no interview in the test period?', 'Then you can stop. You do not have to continue with the full package.'],
  guarantee: ['Do you guarantee a job?', 'No. I do not promise a job. I make your applications stronger and more visible.'],
  alone: ['Do you work alone?', 'Yes. I do every step of your package myself.'],
  duration: ['How long does it take?', 'It depends on your case. The service is new, so there is no typical duration yet. The fastest case so far took 2 months. This is not a promise.'],
  languages: ['Which languages do you work in?', 'I work in Czech, English and Ukrainian.'],
  industries: ['Which jobs and industries?', 'I help with all industries and job types.'],
  cannotContinue: ['What if you cannot continue the work?', 'Contact me. We can talk about a refund.'],
  start: ['How do I start?', `Message me on LinkedIn or email ${site.email}.`],
  data: ['What happens with my personal data?', 'I use your data only for your job search. I do not share it with third parties. See the [privacy notice](privacy).'],
  finalPrice: ['Is 12,300 CZK the final price?', 'Yes. 12,300 CZK is the final price. There are no extra fees.'],
  parts: ['Can I pay in parts?', 'No. You pay for the package in one payment.'],
};

export default {
  lang: 'en',
  code: 'EN',
  languageName: 'English',
  quotes: ['“', '”'],
  jobTitle: 'Job-search consultant',
  tagline: 'Job-search consultant in Czechia.',

  ui: {
    skip: 'Skip to content',
    home: 'home',
    mainNav: 'Main',
    footerNav: 'Footer',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    pages: 'Pages',
    contact: 'Contact',
    message: 'Message me on LinkedIn',
    email: 'Write me an email',
    askTest: 'Ask about the test period',
    openLinkedIn: 'Open my LinkedIn profile',
    portrait: 'Portrait of Diana Harnyk',
    source: 'Source',
    legal: 'Legal / Imprint',
    privacy: 'Privacy notice',
    reviewsEmpty: 'Reviews from my clients will appear here soon.',
    notFound: 'Page *not found*',
    notFoundTitle: 'Page not found',
    goHome: 'Go to the home page',
  },

  nav: { whatIDo: 'What I do', pricing: 'Pricing', about: 'About', reviews: 'Reviews', faq: 'FAQ', contact: 'Contact' },

  home: {
    title: 'Diana Harnyk – Job-search consultant in Czechia',
    description: 'I manage your job search with you – from market analysis to the HR conversation.',
    lead: 'I manage your job search with you – from market analysis to the HR conversation.',
    statement: 'Easy Apply sends your resume into the void. *I send it to people.*',
    stepsHeading: 'What I *do*',
    steps: [
      ['Market and job-seeker analysis', 'Before your resume, I read the market and your profile.'],
      ['Resume editing', 'I edit your resume so employers see your value in a few seconds.'],
      ['Job matching', 'I look for roles that match your profile and the market.'],
      ['Fast applications and HR contact', 'I send applications quickly and keep in contact with HR departments.'],
    ],
    stepsLink: 'What I do in detail',
    packageHeading: 'One package: *12,300 CZK*, final price.',
    package: ['Market and job-seeker analysis', 'Resume editing', 'Job matching', 'Fast applications and HR contact'],
    packageNote: 'Not sure yet? Ask me about a 2-week test period.',
    packageLink: 'See pricing details',
    reviewsHeading: 'What *my clients* say',
    reviewsLink: 'All reviews',
    aboutHeading: 'About *me*',
    about: 'I am Bc. Diana Harnyk, a career consultant and HR specialist. I help professionals find their next role without the exhaustion of a long job search. I take over the heavy work – from market research and your resume to the first contact with recruiters – so you can prepare for interviews and build your skills. I work with each client personally.',
    aboutLink: 'More about me',
    faqHeading: 'Questions',
    faq: [faq.cost, faq.guarantee, faq.tryFirst, faq.start],
    faqLink: 'All questions',
    cta: 'Write to me. *Tell me what job you want.*',
  },

  whatIDo: {
    title: 'What I do – Diana Harnyk',
    description: 'Four steps: market analysis, resume editing, job matching, fast applications and HR contact. I do each one myself.',
    heading: 'What I *do*',
    lead: 'Four steps. I do each one myself.',
    labels: { do: 'What I do', give: 'What you give me', get: 'What you get' },
    steps: [
      {
        title: 'Market and job-seeker analysis',
        do: 'I study the Czech job market for your field. I read your profile the way an employer does.',
        give: 'Your current resume and the role you want.',
        get: 'Ongoing chat with me, and meetings when needed. Not a one-time delivery.',
      },
      {
        title: 'Resume editing',
        do: 'I edit your resume so employers see your value in a few seconds. I explain each change.',
        give: 'Your resume and the facts behind it.',
        get: 'An edited resume in Czech, English or Ukrainian, as you need. LinkedIn profile edits are included.',
      },
      {
        title: 'Job matching',
        do: 'I look for roles that match your profile and the market.',
        give: 'Your goals, your city and your limits.',
        get: 'Matching roles that we review together.',
      },
      {
        title: 'Fast applications and HR contact',
        do: 'I send applications quickly and keep in contact with HR departments.',
        give: '', // TODO: approval process
        get: 'Updates: we stay in contact in chat the whole time.',
      },
    ],
    quote: 'Fewer applications. *Better ones.*',
    timelineHeading: 'What happens *when*',
    timeline: [
      ['Start', 'First meeting', 'Goals and how the service works.'],
      ['Optional', 'Test period', '2 weeks. If you get no interview in this time, you can stop.'],
      ['Step 1', 'Analysis', 'Depends on your case.'],
      ['Steps 2–3', 'Resume and job matching', 'Depends on your case.'],
      ['Step 4', 'Applications and HR contact', 'Depends on your case.'],
    ],
    cta: 'Questions about your case? *Write to me.*',
  },

  pricing: {
    title: 'Pricing – Diana Harnyk',
    description: 'One job-search package. One price: 12,300 CZK, final price. Ask about the 2-week test period.',
    heading: 'One package. *One price.*',
    packageName: 'Job-search package',
    price: '12,300 CZK',
    finalPrice: 'Final price.',
    includes: ['Market and job-seeker analysis', 'Resume editing', 'Job matching', 'Fast application submission', 'Regular communication with HR departments'],
    noOther: 'No other packages.',
    whenYouPay: '', // TODO: when you pay
    testHeading: 'Want to *try first?*',
    test: 'You can ask for a 2-week test period. If you get no interview in this time, you can stop. If you want to continue, we move to the full package. If you continue, the test-period fee counts toward the 12,300 CZK.',
    startHeading: 'How to *start*',
    start: [
      ['You message me', 'On LinkedIn or by email.'],
      ['First meeting', 'We set your goals, and I explain how the service works.'],
      ['I begin', 'I start with the market and job-seeker analysis.'],
    ],
    faqHeading: 'Questions about *the price*',
    faq: [faq.finalPrice, faq.guarantee, faq.parts],
    cta: 'Ready to start? *Write to me.*',
  },

  about: {
    title: 'About – Diana Harnyk',
    description: 'Bc. Diana Harnyk, career consultant and HR specialist in Czechia. I work in Czech, English and Ukrainian.',
    role: 'Career consultant and HR specialist.',
    lead: 'Resume and LinkedIn optimization, interview preparation. I turn job-search chaos into a clear strategy.',
    storyHeading: 'My *story*',
    // TODO: education and work experience, from Diana's LinkedIn profile
    story: [
      'I am a career consultant and HR specialist. I help professionals find their next role without the exhaustion of a long job search.',
      'Before I started working under my own name, I co-founded a career consulting project. We took over the heavy part of the job search for our clients: market research, resume screening and the first contact with recruiters.',
      'I kept that approach. The difference is that you now work directly with me. I take care of the search, so you can focus on interviews and on your own development.',
    ],
    helpHeading: 'How I *help*',
    help: [
      ['Your search, managed', 'I look for roles, send applications and handle the first contact with HR. You save time, energy and nerves.'],
      ['A stronger profile', 'I adapt your resume, cover letter and LinkedIn profile for ATS filters and for the recruiter who reads them.'],
      ['Roles that fit', 'I choose open positions by your skills and by what the job market needs now.'],
      ['Interview preparation', 'We prepare for the selection process together, with mock interviews and clear feedback.'],
      ['Advice on your next skills', 'I suggest what to develop, based on real reactions from HR.'],
      ['Knowledge of the market', 'I follow HR trends and changes in the job market.'],
    ],
    principlesHeading: 'My *principles*',
    principles: [
      'Before your resume, I read the market.',
      'I do not send your resume into the void. I send it to people.',
      'One package. I do every step myself.',
    ],
    factsHeading: 'Facts',
    facts: [
      ['Name', site.fullName],
      ['Work', 'Career consultant and HR specialist'],
      ['IČO', site.ico],
      ['Address', site.address],
      ['Languages', 'Czech, English, Ukrainian'],
    ],
    followHeading: 'Follow my posts on *LinkedIn.*',
    cta: 'Let’s look at *your case.*',
  },

  reviews: {
    title: 'Reviews – Diana Harnyk',
    description: 'What clients say about working with Diana Harnyk, job-search consultant in Czechia.',
    heading: 'What *my clients* say',
    cta: 'Want to talk about your case? *Write to me.*',
  },

  faq: {
    title: 'Questions and answers – Diana Harnyk',
    description: 'Price, test period, languages, duration and refunds: answers about job-search consulting with Diana Harnyk.',
    heading: 'Questions and *answers*',
    lead: 'The first sentence of each answer gives the answer.',
    items: [
      faq.who, faq.cost, faq.included, faq.tryFirst, faq.noInterview, faq.guarantee, faq.alone,
      faq.duration, faq.languages, faq.industries, faq.cannotContinue, faq.start, faq.data,
    ],
    cta: 'Still have a question? *Write to me.*',
  },

  contact: {
    title: 'Contact – Diana Harnyk',
    description: 'Write to me on LinkedIn or by email. Tell me your current role, the role you want, and your city.',
    heading: '*Write to me.*',
    lead: 'LinkedIn is the fastest way.',
    sendHeading: 'What to send',
    send: 'Tell me your current role, the role you want, and your city.',
    businessHeading: 'Business details',
  },

  legal: {
    title: 'Legal information – Diana Harnyk',
    description: 'Legal information about the operator of this website.',
    heading: 'Legal information',
    rows: [
      ['Operator', 'Bc. Diana Harnyk (sole trader)'],
      ['IČO', site.ico],
      ['Address', `${site.address}, Czech Republic`],
      ['Registration', ''], // TODO: trade register entry, issuing office
      ['Contact', site.email],
      ['Terms of service', ''], // TODO: must describe the test-period condition and the 14-day withdrawal right
      ['Refund statement', 'If the work cannot continue, the client can ask for a refund. Contact me by email.'],
      ['Privacy notice', '[Privacy notice](privacy)'],
      ['Consumer dispute body', ''], // TODO: open legal check L7
    ],
  },

  privacy: {
    title: 'Privacy notice – Diana Harnyk',
    description: 'How Diana Harnyk uses your personal data.',
    heading: 'Privacy notice',
    lead: 'I use your data only for your job search.',
    rows: [
      ['Who processes your data', `${site.fullName}, IČO ${site.ico}, ${site.address}.`],
      ['What data and why', 'I collect your contact details, your CV and our messages. I use them only for your job search. I do not share them with third parties.'],
      ['Cookies and analytics', ''], // TODO: analytics tool and cookie consent
      ['Your rights', ''], // TODO: privacy text
      ['Contact', site.email],
    ],
  },
};
