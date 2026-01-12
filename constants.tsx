
import React from 'react';
import { 
  Globe, 
  GraduationCap, 
  FileText, 
  Search, 
  Users, 
  Briefcase, 
  MessageSquare,
  ShieldCheck,
  PlaneTakeoff,
  Cpu,
  Music,
  Compass,
  Atom,
  Library,
  Info,
  BookOpen,
  MapPin,
  TrendingUp,
  CreditCard,
  UserCheck
} from 'lucide-react';
import { Destination, Service, Testimonial, Metric, ScholarshipInfo, BlogPost, TestPrepProgram } from './types';

export const SCHOLARSHIP_OVERVIEW = {
  hero: {
    headline: "Global Scholarship Opportunities for International Students",
    description: "Professional guidance and structured resources to help students navigate international funding landscapes and achieve their academic objectives.",
    cta: "Book a Free Consultation",
    imageDescription: "A diverse group of international students walking through a historic university campus with modern glass architecture, representing the bridge between academic tradition and future innovation."
  },
  types: [
    { title: "Government-funded", desc: "Grants provided by national governments to attract high-quality international talent." },
    { title: "University scholarships", desc: "Funding offered directly by academic institutions based on internal selection criteria." },
    { title: "Merit-based", desc: "Awarded to applicants with exceptional academic results or professional backgrounds." },
    { title: "Need-based", desc: "Financial assistance for students demonstrating specific socioeconomic requirements." },
    { title: "Partial & full scholarships", desc: "Financial support ranging from tuition waivers to comprehensive cost-of-living coverage." }
  ],
  whoCanApply: [
    { label: "Undergraduate students", detail: "Recent secondary school graduates with consistent academic performance." },
    { label: "Postgraduate students", detail: "Degree holders seeking Master's level education or professional specializations." },
    { label: "International students", detail: "Applicants residing outside of the host country's economic region." },
    { label: "Research-focused applicants", detail: "Candidates for Doctoral studies or advanced academic research fellowships." }
  ],
  whyUs: [
    { label: "Expert guidance", detail: "Consultation with advisors specialized in specific geographical scholarship regions." },
    { label: "Profile assessment", detail: "Evaluation of academic and professional strengths to identify suitable funding." },
    { label: "Application support", detail: "Professional assistance with document preparation and institutional communication." },
    { label: "Visa assistance", detail: "Detailed support for student visa documentation and regulatory compliance." }
  ]
};

export const SCHOLARSHIPS: ScholarshipInfo[] = [
  {
    id: 'germany',
    country: 'Germany',
    title: 'Scholarships for Higher Education in Germany',
    description: 'Access world-class education through a variety of funding programs provided by the German government and leading academic institutions.',
    icon: 'Cpu',
    details: [
      'DAAD EPOS (Development-Related Postgraduate Courses)',
      'Deutschlandstipendium Program',
      'Heinrich Boll Foundation Scholarships',
      'Erasmus+ Mobility Grants'
    ],
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1200',
    fullDetails: {
      universities: ['Technical University of Munich', 'LMU Munich', 'Heidelberg University', 'Humboldt University of Berlin', 'RWTH Aachen'],
      checklist: ['Valid Passport', 'Letter of Motivation', 'Certified Academic Transcripts', 'Proof of Language Proficiency', 'Letters of Recommendation'],
      process: [
        'Research and identify eligible scholarship programs.',
        'Prepare certified academic and language documentation.',
        'Submit applications through Uni-Assist or directly to the university.',
        'Apply for the specific scholarship funding separately if required.',
        'Finalize visa documentation and schedule embassy interview.'
      ],
      coverage: 'The program typically provides monthly stipends for living expenses, health insurance contributions, and in some cases, travel allowances. Tuition is generally covered by the state at public institutions.',
      eligibility: [
        'Consistent academic record (GPA requirements vary by program).',
        'English (IELTS/TOEFL) or German (TestDaF/DSH) proficiency.',
        'Completed Bachelor\'s degree for postgraduate funding.',
        'Relevant professional experience for specific development-related grants.'
      ],
      eligiblePrograms: [
        'Bachelor\'s Degrees',
        'Master\'s Degrees',
        'PhD and Doctoral Research',
        'Research Fellowships'
      ],
      popularCourses: ['Mechanical Engineering', 'Data Science', 'International Business', 'Automotive Technology', 'Environmental Science'],
      whyStudyHere: [
        'Zero tuition fees at most public universities.',
        'Globally recognized degrees and high academic standards.',
        'Strong integration of industry and academic research.',
        'Safe and multicultural environment for international students.'
      ],
      stats: { tuition: '0 - 1,500 EUR/year', livingCost: '900 - 1,100 EUR/month', workRights: '20 hours/week' },
      faqs: [
        { question: "Is German language proficiency mandatory?", answer: "While many programs are taught in English, basic German is recommended for social integration and specific local scholarship eligibility." },
        { question: "Can international students work during their studies?", answer: "Yes, students are generally permitted to work up to 120 full days or 240 half days per year." },
        { question: "What does the monthly stipend cover?", answer: "Stipends like the DAAD provide approximately 934 EUR, intended to cover accommodation, food, and personal expenses." },
        { question: "Is health insurance required?", answer: "Yes, all students in Germany must have valid health insurance coverage for the duration of their stay." }
      ],
      visaRequirements: [
        'Official admission letter from the university.',
        'Proof of financial resources (Blocked Account or Scholarship Award).',
        'Valid health insurance policy.',
        'Previous academic certificates and transcripts.',
        'Motivation letter and CV.'
      ],
      postStudyWork: 'International graduates are entitled to an 18-month residence permit to seek employment related to their qualifications. Successful employment can lead to an EU Blue Card or long-term residency.'
    }
  },
  {
    id: 'austria',
    country: 'Austria',
    title: 'Scholarship Opportunities in Austria',
    description: 'Austria provides specialized research grants and mobility funding for international students, with a strong focus on technical and cultural education.',
    icon: 'Music',
    details: ['Ernst Mach Grant', 'Austrian Government Scholarship', 'CEEPUS Network Exchange'],
    image: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=1200',
    fullDetails: {
      universities: ['University of Vienna', 'Vienna University of Technology', 'University of Innsbruck', 'Graz University of Technology'],
      checklist: ['Validated Educational Certificates', 'Health Insurance Proof', 'Financial Sustainability Evidence', 'Standardized Language Scores'],
      process: [
        'Identify target institutions and research areas.',
        'Submit application through the OeAD online portal.',
        'Await selection committee interview and final approval.',
        'Submit residence permit application (Aufenthaltsbewilligung).',
        'Travel to Austria and register at the host university.'
      ],
      coverage: 'Funding usually includes a monthly grant for living costs (approx. 1,050 EUR), accommodation subsidies, and health insurance. Travel allowances are provided for select distance categories.',
      eligibility: [
        'Applicants must be aged 35 or under (for Master’s/Doctoral grants).',
        'Excellent academic performance in the previous degree.',
        'Enrollment in a recognized international university (for mobility grants).',
        'Proficiency in German or English based on the program requirements.'
      ],
      eligiblePrograms: [
        'Master’s Degrees',
        'PhD and Research Fellowships',
        'Short-term Research Stays',
        'Post-Doctoral Fellowships'
      ],
      popularCourses: ['Music and Arts', 'International Law', 'Technical Physics', 'Architecture', 'Sustainability Management'],
      whyStudyHere: [
        'Strategic location in Central Europe.',
        'Rich cultural and academic heritage.',
        'Relatively low tuition fees compared to other Western countries.',
        'High quality of life and safety standards.'
      ],
      stats: { tuition: '726.72 EUR/semester', livingCost: '950 - 1,200 EUR/month', workRights: '20 hours/week' },
      faqs: [
        { question: "What is the Ernst Mach Grant?", answer: "It is a mobility grant for international students and researchers to study or conduct research at an Austrian university of applied sciences." },
        { question: "Do I need to pay tuition if I have a scholarship?", answer: "Most government scholarships include a tuition fee waiver or the grant is calculated to cover these costs." }
      ],
      visaRequirements: [
        'Signed Application Form',
        'Current Passport-size Photo',
        'Accommodation Proof in Austria',
        'Clean Criminal Record Certificate',
        'Grant Confirmation Letter'
      ],
      postStudyWork: 'Graduates can extend their residence permit for 12 months to seek employment. Once a job offer meeting salary requirements is secured, they can apply for the Red-White-Red Card.'
    }
  },
  {
    id: 'norway',
    country: 'Norway',
    title: 'Scholarship Opportunities in Norway',
    description: 'Norway offers various funding programs, particularly for research and specialized academic exchanges, ensuring high academic standards.',
    icon: 'Compass',
    details: ['EEA and Norway Grants', 'High North Fellowship Programme', 'Institutional PhD Fellowships'],
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200',
    fullDetails: {
      universities: ['University of Oslo', 'University of Bergen', 'NTNU', 'UiT The Arctic University of Norway'],
      checklist: ['Bachelor\'s degree certificate', 'Language proficiency (IELTS/TOEFL)', 'Statement of Purpose', 'Financial statement (if not fully funded)'],
      process: [
        'Check specific institutional application periods (often early Winter).',
        'Submit digital application via the Søknadsweb portal.',
        'Provide evidence of academic prerequisites for the chosen program.',
        'Apply for the Norwegian Study Permit after receiving the admission letter.',
        'Arrange student housing through local Student Welfare Organizations (SiO/Sammen).'
      ],
      coverage: 'Since public tuition is often free, scholarships primarily focus on living stipends, housing assistance, and research materials for postgraduate levels.',
      eligibility: [
        'High academic standing (typically equivalent to a B grade or higher).',
        'English proficiency for international Master\'s programs.',
        'Specific research proposal for Doctoral and Fellowship applicants.',
        'Residency in a partner country for bilateral exchange programs.'
      ],
      eligiblePrograms: [
        'Master’s Degrees',
        'PhD Research',
        'Advanced Fellowships',
        'Bilateral Mobility Programs'
      ],
      popularCourses: ['Marine Technology', 'Sustainable Energy', 'Global Health', 'Petroleum Engineering', 'Human Rights'],
      whyStudyHere: [
        'Education quality among the highest in the world.',
        'Unique focus on environmental sustainability and polar research.',
        'Equality and flat hierarchy in academic environments.',
        'Stunning natural landscapes and outdoor opportunities.'
      ],
      stats: { tuition: '0 - 15,000 EUR/year', livingCost: '1,200 - 1,400 EUR/month', workRights: '20 hours/week' },
      faqs: [
        { question: "Is tuition free for non-EU students?", answer: "As of late 2023, many public universities have introduced tuition fees for non-EU students; however, many scholarship programs are designed to cover these new costs." },
        { question: "How expensive is living in Norway?", answer: "It is high compared to the EU average, but student benefits and part-time work options help balance the costs." }
      ],
      visaRequirements: [
        'Admission Letter',
        'Financial Documentation (Blocked amount in Norwegian Bank)',
        'Housing Documentation',
        'Valid Travel Document',
        'Completed Study Permit Application'
      ],
      postStudyWork: 'Graduates can apply for a job seeker permit valid for up to 1 year after completing their degree. Finding a relevant job allows transition to a skilled worker residence permit.'
    }
  },
  {
    id: 'slovakia',
    country: 'Slovakia',
    title: 'Scholarship Opportunities in Slovakia',
    description: 'Slovakia is an emerging destination for Central European education, offering full funding for mobility students and academic researchers.',
    icon: 'Atom',
    details: ['National Scholarship Programme (NSP)', 'SAIA Mobility Grants', 'Governmental Bilateral Scholarships'],
    image: 'https://images.unsplash.com/photo-1555523101-5cc5ec4c718d?auto=format&fit=crop&q=80&w=1200',
    fullDetails: {
      universities: ['Comenius University in Bratislava', 'Slovak University of Technology', 'Pavol Jozef Safarik University'],
      checklist: ['CV/Resume', 'Recommendation Letters', 'Translated Diplomas', 'Medical Certificate'],
      process: [
        'Register on the SAIA (Slovak Academic Information Agency) website.',
        'Upload all required academic and administrative documents.',
        'Submit the application before the seasonal deadlines (typically April and October).',
        'Coordinate with the host university for an acceptance letter.',
        'Apply for the National D-Visa at the Slovak Embassy.'
      ],
      coverage: 'The National Scholarship Programme provides a monthly stipend (approx. 400 - 1,050 EUR depending on level) covering food, accommodation, and personal needs.',
      eligibility: [
        'Currently enrolled at a university outside Slovakia.',
        'Academic researchers and university teachers are also eligible.',
        'Open to students from all over the world regardless of nationality.',
        'Good command of the language used in the chosen study program.'
      ],
      eligiblePrograms: [
        'Master’s Mobility (1-2 semesters)',
        'PhD Studies & Mobility',
        'Research and Teaching Stays',
        'Artistic Stays'
      ],
      popularCourses: ['Information Technology', 'Applied Sciences', 'Biotechnology', 'Pharmacy', 'International Relations'],
      whyStudyHere: [
        'Affordable cost of living within the European Union.',
        'Rich historical heritage and strategic Central European location.',
        'Focus on technical and applied research.',
        'Friendly environment for international students.'
      ],
      stats: { tuition: '2,000 - 5,000 EUR/year', livingCost: '600 - 800 EUR/month', workRights: '20 hours/week' },
      faqs: [
        { question: "What is the NSP?", answer: "The National Scholarship Programme of the Slovak Republic supports study/research mobility of international students, PhD students, and university teachers." },
        { question: "Can I study in English?", answer: "Yes, many universities offer specialized programs in English, particularly in technical and medical fields." }
      ],
      visaRequirements: [
        'Admission/Scholarship Confirmation',
        'Proof of Clean Record (Apostilled)',
        'Financial Means Evidence',
        'Health Insurance Coverage',
        'Residence Confirmation'
      ],
      postStudyWork: 'Non-EU graduates of Slovak universities can stay for up to 9 months to find a job or start a business, which can then be converted into a temporary residence permit for work.'
    }
  },
  {
    id: 'romania',
    country: 'Romania',
    title: 'Scholarship Opportunities in Romania',
    description: 'Romania offers EU-standard degrees and generous government-sponsored programs for non-EU students seeking higher education.',
    icon: 'Library',
    details: ['Ministry of Foreign Affairs Scholarships', 'Romanian State Scholarships', 'Transilvania Academica Scholarship'],
    image: 'https://images.unsplash.com/photo-1549474843-ed8300461926?auto=format&fit=crop&q=80&w=1200',
    fullDetails: {
      universities: ['University of Bucharest', 'Babes-Bolyai University', 'Polytechnic University of Bucharest', 'West University of Timisoara'],
      checklist: ['Certified copy of Birth Certificate', 'Medical Certificate', 'Academic Diplomas (Legally Translated)', 'Application Form for Letter of Acceptance'],
      process: [
        'Submit the application file through the Romanian Embassy or the MFA portal.',
        'Choose up to two study options at different Romanian universities.',
        'Wait for the Ministry of Education to issue the Letter of Acceptance.',
        'Apply for the Long-Stay Visa (Type D/SD) for studies.',
        'Register at the university and apply for the Residence Permit within 30 days of arrival.'
      ],
      coverage: 'Includes tuition fee waivers, free accommodation in student hostels (subject to availability), and a monthly allowance for personal expenses.',
      eligibility: [
        'Non-EU citizenship required for MFA scholarships.',
        'Good academic results (typically 7/10 minimum average).',
        'Applicants must not be over a certain age (e.g., 35 for Bachelor’s).',
        'Willingness to undertake a preparatory year of Romanian language if the program is not in English/French.'
      ],
      eligiblePrograms: [
        'Bachelor’s Degrees',
        'Master’s Degrees',
        'PhD / Doctoral Studies',
        'Preparatory Language Year'
      ],
      popularCourses: ['Medicine and Dentistry', 'Computer Science', 'Oil and Gas Engineering', 'International Relations', 'Agriculture'],
      whyStudyHere: [
        'Fastest internet speeds in Europe for tech students.',
        'Low cost of living compared to Western EU nations.',
        'Globally recognized EU diplomas.',
        'Rich cultural diversity and welcoming local communities.'
      ],
      stats: { tuition: '2,000 - 6,000 EUR/year', livingCost: '500 - 700 EUR/month', workRights: '20 hours/week' },
      faqs: [
        { question: "Can I study in English in Romania?", answer: "Yes, many universities have programs specifically designed for international students in English, French, or German." },
        { question: "Does the scholarship cover airfare?", answer: "Generally, no; students are responsible for their own international travel costs to Romania." }
      ],
      visaRequirements: [
        'Letter of Acceptance from the Ministry of Education',
        'Proof of Payment for the first year (if not fully funded)',
        'Proof of Financial Means (approx. 500 EUR/month)',
        'Medical Insurance for the duration of the visa',
        'Clean Criminal Record'
      ],
      postStudyWork: 'Graduates can extend their residence permit to seek work. Romania is increasingly becoming a tech hub, offering many opportunities for STEM graduates in multi-national corporations.'
    }
  }
];

export const SERVICE_DETAILS = [
  {
    id: 'online-counselling',
    title: 'Online Meeting & Virtual Counselling',
    heroImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200',
    description: 'Connect with our expert counsellors from the comfort of your home. We offer comprehensive virtual sessions to discuss your study abroad plans, answer your queries, and guide you through the initial steps.',
    features: [
      'Flexible timing to suit your schedule',
      'Video conferencing via Zoom/Google Meet',
      'Screen sharing for document review',
      'Recorded sessions for your reference'
    ],
    whoIsItFor: 'Students and parents who cannot visit our offices physically or prefer remote consultation.'
  },
  {
    id: 'admission',
    title: 'Admission Counselling',
    heroImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200',
    description: 'Our core service focuses on matching your profile with the best-fit universities and programs. We handle the entire application process, ensuring error-free submissions and maximizing your acceptance chances.',
    features: [
      'Profile evaluation and university shortlisting',
      'SOP/LOR editing and refinement',
      'Application form filling assistance',
      'Follow-up with universities'
    ],
    whoIsItFor: 'Students ready to apply to universities in Australia, UK, USA, Canada, Europe, or Japan.'
  },
  {
    id: 'visa',
    title: 'Student Visa Services',
    heroImage: 'https://images.unsplash.com/photo-1569098644584-210bcd375b59?auto=format&fit=crop&q=80&w=1200',
    description: 'Navigating visa requirements can be complex. Our specialized visa team guides you through the documentation, financial evidence preparation, and interview process to ensure a high success rate.',
    features: [
      'Checklist of required documents',
      'Financial document guidance',
      'Visa application form assistance',
      'Mock visa interviews'
    ],
    whoIsItFor: 'Students who have received an offer letter and are preparing for their visa application.'
  },
  {
    id: 'personality-test',
    title: 'Personality Assessment Test',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
    description: 'Unsure about which career path to choose? Our scientific personality assessment helps identify your strengths, interests, and suitable career options to make informed educational decisions.',
    features: [
      'Standardized psychometric testing',
      'Detailed career report',
      'One-on-one counselling to discuss results',
      'Course recommendations based on personality'
    ],
    whoIsItFor: 'High school graduates or anyone confused about their career direction.'
  }
];

export const DESTINATIONS: Destination[] = [
  { 
    id: 'aus', 
    name: 'Australia', 
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=1200', 
    description: 'Top-tier education in a vibrant environment.',
    fullContent: {
      seoTitle: "Study in Australia | Top Universities, Costs, & Visas - San Marina Education",
      metaDescription: "Discover everything about studying in Australia. Explore top universities, scholarship options, tuition fees, and the visa process with San Marina.",
      heroHeadline: "Your Gateway to World-Class Education in Australia",
      heroSubHeadline: "From pristine beaches to top-ranked universities, Australia offers a life-changing education and career opportunities for international students.",
      whyStudy: [
        "Home to 7 of the top 100 universities in the world.",
        "Recognized globally for high-quality research and innovative teaching methods.",
        "A safe, multicultural society with a high standard of living.",
        "Flexible post-study work rights for international graduates.",
        "Wide range of scholarships available for high-achieving students."
      ],
      popularCities: [
        { name: "Sydney", description: "Australia's largest city, home to iconic landmarks and top universities.", jobs: "Huge job market in finance, tourism, and tech.", cost: "High" },
        { name: "Melbourne", description: "The cultural capital, known for its arts, coffee, and student lifestyle.", jobs: "Strong opportunities in creative arts, healthcare, and IT.", cost: "High" },
        { name: "Brisbane", description: "Sunny weather and a relaxed lifestyle with growing industries.", jobs: "Rapidly expanding job market in tourism and business.", cost: "Medium" },
        { name: "Perth", description: "A boomtown with high wages and a strong engineering sector.", jobs: "Excellent for mining, engineering, and resources.", cost: "Medium" },
        { name: "Adelaide", description: "Affordable living costs and a strong sense of community.", jobs: "Growing opportunities in defense and space industries.", cost: "Low" }
      ],
      studyOptions: [
        { degree: "Diploma / VET", duration: "1 - 2 Years", requirement: "Completed 10+2 (accessible entry)" },
        { degree: "Bachelor's Degree", duration: "3 - 4 Years", requirement: "Completed 10+2 with good grades" },
        { degree: "Master's Degree", duration: "1.5 - 2 Years", requirement: "Bachelor's degree from a recognised uni" },
        { degree: "PhD / Doctorate", duration: "3 - 4 Years", requirement: "Master's degree + research component" }
      ],
      universities: [
        {
          category: "The Group of Eight (Go8)",
          list: ["University of Melbourne", "Australian National University", "University of Sydney", "University of Queensland", "University of New South Wales", "Monash University", "University of Western Australia", "University of Adelaide"]
        },
        {
          category: "Technology & Research Focused",
          list: ["UTS Sydney", "RMIT University", "Curtin University", "QUT Brisbane", "Deakin University"]
        }
      ],
      courses: [
        "Information Technology and Data Science",
        "Business Analytics and Finance",
        "Nursing and Healthcare Management",
        "Engineering (Civil, Mechanical, Renewable)",
        "Environmental Science and Marine Biology"
      ],
      costs: [
        { item: "Undergraduate Degrees", range: "AUD 20,000 - AUD 45,000 per year" },
        { item: "Postgraduate Degrees", range: "AUD 22,000 - AUD 50,000 per year" },
        { item: "Vocational Education (VET)", range: "AUD 4,000 - AUD 22,000 per year" },
        { item: "Living Expenses (Standard)", range: "AUD 29,710 per year (Official requirement)" }
      ],
      scholarships: [
        "Australia Awards: Fully funded government scholarships for development-related study.",
        "Destination Australia: Up to AUD 15,000 per year for students studying in regional areas.",
        "University Merit Scholarships: Ranging from 10% to 50% tuition fee waivers.",
        "Research Training Program (RTP): For Masters by Research or PhD students."
      ],
      admissionRequirements: [
        "Academic Transcripts: Successfully completed high school or undergraduate degree.",
        "English Proficiency: IELTS (6.0 - 7.0), PTE (50 - 65), or TOEFL equivalents.",
        "Genuine Student (GS) Requirement: Evidence of genuine intent to study in Australia.",
        "Financial Evidence: Proof of funds to cover tuition and living costs.",
        "Health and Character: Valid Overseas Student Health Cover (OSHC) and police clearance."
      ],
      visaProcess: [
        "Apply for an offer letter from a CRICOS-registered provider.",
        "Accept the offer and receive a Confirmation of Enrolment (CoE).",
        "Create an ImmiAccount and start the Subclass 500 visa application.",
        "Upload mandatory documents: Passport, CoE, GS statement, Financials.",
        "Complete health examinations at an approved panel physician.",
        "Wait for processing (typically 4-8 weeks) and receive visa notification."
      ],
      workRights: "International students in Australia are allowed to work up to 48 hours per fortnight while the semester is in session and unlimited hours during scheduled holidays.",
      postStudyWork: "The Temporary Graduate Visa (Subclass 485) allows students to stay and work in Australia for 2-4 years depending on their qualification level and location of study (Regional areas may offer extra years).",
      whyUs: [
        "Certified Australian education counsellors.",
        "Direct partnership with top Australian universities.",
        "High visa success rate for Australia.",
        "Assistance with GTE/GS statement preparation.",
        "Pre-departure briefings for student life in Australia."
      ]
    }
  },
  {
    id: 'uk',
    name: 'UK',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1200',
    description: 'Globally recognised degrees and career opportunities.',
    fullContent: {
      seoTitle: "Study in UK from Nepal | Top Universities, Costs, & Visas - San Marina Education",
      metaDescription: "Expert guidance for Nepali students to study in the UK. Learn about costs, scholarships, post-study work rights, and visa requirements.",
      heroHeadline: "Study in UK from Nepal",
      heroSubHeadline: "Globally recognised degrees, work rights, scholarships & expert visa guidance for Nepali students",
      whyStudy: [
        "UK degrees are globally recognised, including in Nepal.",
        "Shorter course duration (3-year Bachelor's, 1-year Master's) saves time and money.",
        "High acceptance rate for Nepali students with diverse academic backgrounds.",
        "Generous part-time work opportunities (20 hours/week) to support living expenses.",
        "Graduate Route (Post-Study Work) allows 2-3 years of work after graduation.",
        "Safe and student-friendly environment with a strong Nepali student community.",
        "Access to world-class research and historic academic institutions."
      ],
      popularCities: [
        { name: "London", description: "The global academic and financial capital.", jobs: "Abundant opportunities in all sectors.", cost: "High" },
        { name: "Manchester", description: "A vibrant student hub known for technology and media.", jobs: "Strong job market for graduates.", cost: "Medium" },
        { name: "Birmingham", description: "UK's second-largest city with diverse universities.", jobs: "Growing opportunities in business and engineering.", cost: "Medium" },
        { name: "Leeds", description: "A top destination for law, finance, and arts.", jobs: "High demand for skilled professionals.", cost: "Medium" },
        { name: "Coventry", description: "Student-centric city with top-ranked modern universities.", jobs: "Excellent for automotive and engineering roles.", cost: "Medium" }
      ],
      studyOptions: [
        { degree: "Diploma / Foundation", duration: "6 - 12 Months", requirement: "Completed SEE or 10+2 (with lower grades)" },
        { degree: "Bachelor's Degree", duration: "3 - 4 Years", requirement: "Completed 10+2 with good grades (or Foundation)" },
        { degree: "Master's Degree", duration: "1 Year", requirement: "Completed Bachelor's degree from a recognised university" },
        { degree: "PhD / Doctorate", duration: "3 - 4 Years", requirement: "Master's degree with research proposal" }
      ],
      universities: [
        { category: "Russell Group Universities", list: ["University of Manchester", "University of Leeds", "University of Birmingham", "University of Warwick"] },
        { category: "Modern & Student Friendly", list: ["Coventry University", "University of West London", "Leeds Beckett University", "University of Hertfordshire"] }
      ],
      courses: [
        "Business & Management", "Nursing & Public Health", "Computer Science & IT", "Engineering", "Law & Hospitality"
      ],
      costs: [
        { item: "Tuition Fees (Average)", range: "£12,000 - £18,000 per year" },
        { item: "Living Cost (London)", range: "£1,334 per month (approx.)" },
        { item: "Living Cost (Outside London)", range: "£1,023 per month (approx.)" },
        { item: "Total Yearly Estimate", range: "£22,000 - £30,000 (Tuition + Living)" }
      ],
      scholarships: [
        "Chevening Scholarship: Prestigious fully-funded UK government scholarship.",
        "University-Specific Scholarships: Merit-based tuition discounts (£1,000 - £5,000).",
        "British Council Women in STEM Scholarships.",
        "San Marina Education helps Nepali students apply for all eligible scholarships."
      ],
      admissionRequirements: [
        "Academic: 10+2 for Bachelor's, Bachelor's for Master's (min 50-60%).",
        "English Tests: IELTS (6.0+), PTE (58+), or University Specific Tests.",
        "Medium of Instruction (MOI): Accepted by select universities if Bachelor's was in English.",
        "Study Gap: Accepted with valid experience (realistic explanation required).",
        "Financials: 28-day bank statement showing tuition + living costs."
      ],
      visaProcess: [
        "Free Counselling at San Marina Education (Nepal).",
        "University & Course Selection based on profile and budget.",
        "Offer Letter Application & Interview Preparation.",
        "CAS (Confirmation of Acceptance for Studies) Request.",
        "Financial Documentation & SOP Preparation.",
        "Visa Application & Biometrics.",
        "Pre-departure Briefing in Nepal."
      ],
      workRights: "International students can work 20 hours per week during term time and full-time during holidays. Common jobs include retail, hospitality, and campus roles, helping manage living expenses.",
      postStudyWork: "The Graduate Route allows international graduates to stay in the UK for 2 years (3 years for PhD) to work or look for work at any skill level, offering a path to long-term career growth.",
      whyUs: [
        "Experienced counsellors in Nepal with UK expertise.",
        "Transparent, honest, and parent-friendly guidance.",
        "High visa success rate with meticulous document checking.",
        "End-to-end support: From application to arrival.",
        "Dedicated parent counselling sessions available."
      ]
    }
  },
  {
    id: 'can',
    name: 'Canada',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=1200',
    description: 'Diverse culture and friendly regulations.',
    fullContent: {
      seoTitle: "Study in Canada from Nepal | Colleges, Costs, & Visas - San Marina Education",
      metaDescription: "Expert guidance for Nepali students to study in Canada. Explore SDS, PGWP, and top colleges with San Marina.",
      heroHeadline: "Build Your Future in Canada",
      heroSubHeadline: "World-class education, welcoming communities, and clear pathways to permanent residency for eligible graduates.",
      whyStudy: [
        "Consistently ranked as one of the best countries for quality of life.",
        "Post-Graduation Work Permit (PGWP) allows up to 3 years of work.",
        "Affordable tuition fees compared to US and UK.",
        "Strong focus on research and practical skills (Co-op programs).",
        "Clear pathways to Permanent Residency (PR) for skilled graduates."
      ],
      popularCities: [
        { name: "Toronto", description: "Canada's financial and cultural hub.", jobs: "Huge opportunities in business, tech, and finance.", cost: "High" },
        { name: "Vancouver", description: "Scenic coastal city with a mild climate.", jobs: "Strong in film, tech, and tourism.", cost: "High" },
        { name: "Montreal", description: "A vibrant bilingual city with European flair.", jobs: "Hub for gaming, AI, and aerospace.", cost: "Medium" },
        { name: "Ottawa", description: "The capital city, known for safety and stability.", jobs: "Government and tech sector jobs.", cost: "Medium" },
        { name: "Calgary", description: "Gateway to the Rockies with a booming energy sector.", jobs: "Energy, engineering, and logistics.", cost: "Medium" }
      ],
      studyOptions: [
        { degree: "Diploma / Advanced Diploma", duration: "2 - 3 Years", requirement: "Completed 10+2 (popular for colleges)" },
        { degree: "Bachelor's Degree", duration: "4 Years", requirement: "Completed 10+2 with strong academics" },
        { degree: "Post-Graduate Certificate", duration: "1 - 2 Years", requirement: "Bachelor's degree (career-focused)" },
        { degree: "Master's Degree", duration: "2 Years", requirement: "4-year Bachelor's + high GPA" }
      ],
      universities: [
        {
          category: "Top Universities",
          list: ["University of Toronto", "UBC", "McGill University", "University of Alberta", "McMaster University"]
        },
        {
          category: "Popular Colleges",
          list: ["Seneca College", "Humber College", "Centennial College", "George Brown College", "Langara College"]
        }
      ],
      courses: [
        "Project Management & Business",
        "Computer Programming & IT",
        "Health Sciences & Nursing",
        "Engineering Technology",
        "Hospitality & Tourism"
      ],
      costs: [
        { item: "College Diploma", range: "CAD 15,000 - CAD 20,000 per year" },
        { item: "University Degree", range: "CAD 25,000 - CAD 50,000 per year" },
        { item: "Living Expenses (GIC)", range: "CAD 20,635 (Required for SDS)" },
        { item: "Health Insurance", range: "CAD 600 - CAD 900 per year" }
      ],
      scholarships: [
        "Entrance Scholarships: CAD 1,000 - CAD 5,000 based on academic merit.",
        "Lester B. Pearson International Scholarship (UofT).",
        "Vanier Canada Graduate Scholarships (PhD).",
        "College-specific bursaries for international students."
      ],
      admissionRequirements: [
        "Academics: Min 60% in 10+2 for Diploma, 70%+ for University.",
        "English: IELTS 6.0 (no band < 6.0) for SDS category.",
        "Gap: Explainable gaps accepted, but recent education preferred.",
        "Backlogs: Minimal backlogs preferred (universities are strict).",
        "Financials: GIC (Guaranteed Investment Certificate) of CAD 20,635."
      ],
      visaProcess: [
        "Choose a course and apply to a DLI (Designated Learning Institution).",
        "Receive Letter of Acceptance (LOA).",
        "Pay one year tuition fee and purchase GIC.",
        "Undergo Medical Exam.",
        "Apply for Study Permit via SDS (Student Direct Stream) or Regular stream.",
        "Submit biometrics and wait for approval."
      ],
      workRights: "International students can work up to 24 hours per week off-campus during academic sessions and full-time during scheduled breaks.",
      postStudyWork: "Graduates from eligible DLIs can apply for a Post-Graduation Work Permit (PGWP) valid for 1 to 3 years, depending on the program length.",
      whyUs: [
        "Expertise in SDS applications.",
        "Guidance on choosing the right province for PR goals.",
        "Assistance with GIC and tuition transfers.",
        "Pre-departure briefing on Canadian life.",
        "Strong network of alumni in Canada."
      ]
    }
  },
  {
    id: 'usa',
    name: 'USA',
    image: 'https://images.unsplash.com/photo-1550945034-5e9721e471ba?auto=format&fit=crop&q=80&w=1200',
    description: 'Global hub for research and opportunities.',
    fullContent: {
      seoTitle: "Study in USA from Nepal | Universities, Scholarships, & F1 Visa - San Marina",
      metaDescription: "Pursue your American dream with San Marina Education. Expert counselling for US universities, scholarships, and F1 visa guidance.",
      heroHeadline: "Experience World-Class Education in the USA",
      heroSubHeadline: "Home to the world's top universities, cutting-edge research, and boundless career opportunities.",
      whyStudy: [
        "Home to the highest number of top-ranked universities globally.",
        "Flexible education system (change majors, opt for minors).",
        "Huge emphasis on research, innovation, and practical training.",
        "Generous scholarships and financial aid for international students.",
        "OPT (Optional Practical Training) allows up to 3 years of work for STEM graduates."
      ],
      popularCities: [
        { name: "New York", description: "The city that never sleeps, global business hub.", jobs: "Finance, Media, Tech, Fashion.", cost: "Very High" },
        { name: "Boston", description: "The academic capital of the US.", jobs: "Education, Biotech, Healthcare.", cost: "High" },
        { name: "San Francisco", description: "Tech capital of the world (Silicon Valley).", jobs: "Technology, Startups, Innovation.", cost: "Very High" },
        { name: "Dallas", description: "Affordable living with a booming economy.", jobs: "Energy, Tech, Telecom.", cost: "Medium" },
        { name: "Chicago", description: "Major architectural and financial center.", jobs: "Finance, Manufacturing, Tech.", cost: "High" }
      ],
      studyOptions: [
        { degree: "Bachelor's Degree", duration: "4 Years", requirement: "Completed 10+2 + SAT (optional)" },
        { degree: "Master's Degree", duration: "1.5 - 2 Years", requirement: "4-year Bachelor's + GRE/GMAT (optional)" },
        { degree: "STEM Programs", duration: "Varries", requirement: "Science/Tech focus (3-year OPT eligibility)" },
        { degree: "PhD", duration: "4 - 6 Years", requirement: "Research potential + Bachelor's/Master's" }
      ],
      universities: [
        {
          category: "Ivy League & Tier 1",
          list: ["Harvard", "MIT", "Stanford", "Yale", "Princeton"]
        },
        {
          category: "Student Popular & Affordable",
          list: ["University of Texas Arlington", "University of North Texas", "Minnesota State University", "Kent State University", "Arkansas State University"]
        }
      ],
      courses: [
        "Computer Science & AI",
        "Data Analytics & Information Systems",
        "Business Administration (MBA)",
        "Engineering (Civil, Electrical, Mechanical)",
        "Health Sciences & Public Health"
      ],
      costs: [
        { item: "Tuition (Public Uni)", range: "$15,000 - $35,000 per year" },
        { item: "Tuition (Private Uni)", range: "$30,000 - $60,000 per year" },
        { item: "Living Expenses", range: "$10,000 - $18,000 per year" },
        { item: "Total Estimate (I-20)", range: "$25,000 - $50,000+ per year" }
      ],
      scholarships: [
        "Merit-based University Scholarships: $5,000 - Full Tuition.",
        "Fulbright Scholarship: Prestigious government funding.",
        "Assistantships (GA/RA/TA): For Master's/PhD students (covers tuition + stipend).",
        "San Marina helps identify universities with high scholarship potential."
      ],
      admissionRequirements: [
        "Academics: Good GPA in 10+2 or Bachelor's.",
        "English: TOEFL (80+), IELTS (6.5+), PTE (58+), or Duolingo (110+).",
        "Standardized Tests: SAT/ACT (UG), GRE/GMAT (Grad) - increasingly optional.",
        "Documents: SOP, LORs, Resume, Financial affidavit.",
        "Interview: University interview (sometimes) and Visa Interview (mandatory)."
      ],
      visaProcess: [
        "Apply to universities and receive acceptance.",
        "Submit financial docs to get the I-20 form.",
        "Pay the SEVIS fee (I-901).",
        "Complete the DS-160 visa application form.",
        "Book a visa interview slot at the US Embassy.",
        "Attend the interview and receive your visa."
      ],
      workRights: "Students can work 20 hours/week on-campus during terms and 40 hours/week during breaks. Off-campus work is restricted (CPT/OPT only).",
      postStudyWork: "Optional Practical Training (OPT) allows 1 year of work. STEM graduates can extend this by 24 months, totaling 3 years of work rights.",
      whyUs: [
        "Mock Interview preparation for the US Embassy interview.",
        "Scholarship-focused university shortlisting.",
        "Guidance on writing winning SOPs.",
        "Expertise in F1 visa documentation.",
        "Career counseling for high-demand STEM fields."
      ]
    }
  },
  {
    id: 'eur',
    name: 'Europe',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1200',
    description: 'Cultural richness and quality living.',
    fullContent: {
      seoTitle: "Study in Europe from Nepal | Germany, France, Nordic & More - San Marina",
      metaDescription: "Explore affordable and high-quality education in Europe. Learn about studying in Germany, France, and other Schengen countries.",
      heroHeadline: "Unlock Opportunities in Europe",
      heroSubHeadline: "Experience high-quality education, low tuition fees, and the freedom to travel across the Schengen area.",
      whyStudy: [
        "Access to 27+ Schengen countries with a single visa.",
        "Many public universities offer low or zero tuition fees (e.g., Germany).",
        "Wide range of programs taught entirely in English.",
        "Rich history, culture, and high standard of living.",
        "Strong industry links and research opportunities."
      ],
      popularCities: [
        { name: "Berlin", description: "Germany's startup hub, affordable and vibrant.", jobs: "Tech, Creative Arts, Startups.", cost: "Medium" },
        { name: "Paris", description: "Global center for art, fashion, and business.", jobs: "Fashion, Luxury, Business.", cost: "High" },
        { name: "Munich", description: "Economic powerhouse of Germany.", jobs: "Automotive, Engineering, Tech.", cost: "High" },
        { name: "Amsterdam", description: "International business hub.", jobs: "Logistics, Finance, Tech.", cost: "High" },
        { name: "Copenhagen", description: "Sustainable and happy city.", jobs: "Green Tech, Design, Pharma.", cost: "High" }
      ],
      studyOptions: [
        { degree: "Bachelor's Degree", duration: "3 - 4 Years", requirement: "10+2 (13 years education often required for Germany)" },
        { degree: "Master's Degree", duration: "1.5 - 2 Years", requirement: "Bachelor's degree" },
        { degree: "Foundation Year", duration: "1 Year", requirement: "Bridge for 10+2 students to enter EU unis" },
        { degree: "Vocational Training", duration: "2 - 3 Years", requirement: "Practical skills focus (Ausbildung in Germany)" }
      ],
      universities: [
        {
          category: "Technical Universities",
          list: ["TU Munich", "RWTH Aachen", "TU Berlin", "Delft University of Technology"]
        },
        {
          category: "Business Schools",
          list: ["HEC Paris", "INSEAD", "ESMT Berlin", "Copenhagen Business School"]
        }
      ],
      courses: [
        "Mechanical & Automotive Engineering",
        "Computer Science & IT",
        "Business Management & Economics",
        "Environmental Science",
        "Hospitality & Tourism"
      ],
      costs: [
        { item: "Tuition (Public)", range: "€0 - €1,500 per year" },
        { item: "Tuition (Private)", range: "€5,000 - €15,000 per year" },
        { item: "Living Expenses", range: "€800 - €1,200 per month" },
        { item: "Blocked Account", range: "€11,208 (Germany requirement)" }
      ],
      scholarships: [
        "Erasmus+ Scholarship: EU-funded mobility grants.",
        "DAAD Scholarship (Germany): Monthly stipend for grads.",
        "Eiffel Excellence Scholarship (France).",
        "Government grants for non-EU students."
      ],
      admissionRequirements: [
        "Academics: High grades. Germany often requires 1 year of Bachelor's in Nepal or Studienkolleg.",
        "English: IELTS (6.0 - 6.5) for English-taught programs.",
        "German/French: Required only for programs taught in local language.",
        "Entrance Exams: GMAT/GRE for some business/tech schools.",
        "Motivation Letter: Crucial for admission."
      ],
      visaProcess: [
        "Secure admission and pay deposit (if any).",
        "Open a Blocked Account (for Germany) or show funds.",
        "Get health insurance.",
        "Apply for a National Visa (Type D) at the Embassy.",
        "Interview at the Embassy (VFS for some countries).",
        "Travel and apply for Residence Permit."
      ],
      workRights: "Students can work 20 hours/week (120 full days/year in Germany). Post-study, they can look for work for 12-18 months.",
      postStudyWork: "Germany offers 18 months Job Seeker Visa. France offers 1 year (renewable). Netherlands offers 'Orientation Year'.",
      whyUs: [
        "Specialized team for Germany and France.",
        "Assistance with Blocked Account opening.",
        "Guidance on university entrance exams.",
        "Language class arrangements (German/French).",
        "Visa interview preparation."
      ]
    }
  },
  {
    id: 'jp',
    name: 'Japan & Korea',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    description: 'Advanced technology and unique lifestyle.',
    fullContent: {
      seoTitle: "Study in Japan & South Korea from Nepal | Language, Tech, & Career",
      metaDescription: "Launch your career in Asia's tech giants. Study in Japan or South Korea with expert guidance on language schools and universities.",
      heroHeadline: "Innovate in Asia: Japan & South Korea",
      heroSubHeadline: "Master a new language, experience cutting-edge technology, and build a career in global economic powerhouses.",
      whyStudy: [
        "High demand for skilled workers in both countries.",
        "Affordable tuition compared to Western countries.",
        "Safe, clean, and technologically advanced societies.",
        "Generous part-time work rights to cover living costs.",
        "Strong pathways to employment for language-proficient graduates."
      ],
      popularCities: [
        { name: "Tokyo", description: "The world's most populous metropolis.", jobs: "Service, Tech, Teaching.", cost: "High" },
        { name: "Osaka", description: "Known for food and friendly people.", jobs: "Tourism, Hospitality, Trade.", cost: "Medium" },
        { name: "Seoul", description: "Dynamic capital of K-Pop and tech.", jobs: "Electronics, Entertainment, Trade.", cost: "High" },
        { name: "Busan", description: "Coastal city with a major port.", jobs: "Logistics, Tourism, Manufacturing.", cost: "Medium" },
        { name: "Fukuoka", description: "Gateway to Asia, startup friendly.", jobs: "Startups, Trade, Service.", cost: "Low" }
      ],
      studyOptions: [
        { degree: "Language School", duration: "1 - 2 Years", requirement: "10+2 (Focus on JLPT/TOPIK)" },
        { degree: "Vocational College", duration: "2 Years", requirement: "Language N2/Level 3" },
        { degree: "Undergraduate", duration: "4 Years", requirement: "10+2 + EJU/CSAT" },
        { degree: "Graduate School", duration: "2 Years", requirement: "Bachelor's degree" }
      ],
      universities: [
        {
          category: "Japan",
          list: ["University of Tokyo", "Kyoto University", "Waseda University", "Tokyo Institute of Technology"]
        },
        {
          category: "South Korea",
          list: ["Seoul National University", "KAIST", "Yonsei University", "Korea University"]
        }
      ],
      courses: [
        "Japanese/Korean Language",
        "Robotics & Engineering",
        "Game Design & Animation",
        "International Business",
        "Hospitality & Tourism"
      ],
      costs: [
        { item: "Language School Tuition", range: "$5,000 - $7,000 per year" },
        { item: "University Tuition", range: "$4,000 - $10,000 per year" },
        { item: "Living Expenses", range: "$800 - $1,200 per month" },
        { item: "Accommodation (Dorm)", range: "$300 - $600 per month" }
      ],
      scholarships: [
        "MEXT Scholarship (Japan): Fully funded government scholarship.",
        "GKS (Global Korea Scholarship): Fully funded.",
        "JASSO Scholarship: Monthly stipend for students in Japan.",
        "University Tuition Reduction: Often 30-50% for international students."
      ],
      admissionRequirements: [
        "Academics: Completed 10+2 (Min 50%).",
        "Language: Basic Japanese (N5) or Korean often required for visa.",
        "Gap: Study gap up to 3-5 years accepted with explanation.",
        "Sponsor: Strong financial sponsor (family).",
        "Interview: School interview is common."
      ],
      visaProcess: [
        "Apply to school and pass the interview.",
        "Submit documents for COE (Certificate of Eligibility).",
        "Receive COE and pay tuition.",
        "Apply for Visa at the Embassy in Nepal.",
        "Receive Visa and plan travel."
      ],
      workRights: "Japan: 28 hours/week (up to 40 during holidays). Korea: 20-25 hours/week (depending on language level).",
      postStudyWork: "Japan: Designated Activities Visa for job hunting (up to 1 year). Korea: D-10 Job Seeker Visa (up to 2 years).",
      whyUs: [
        "Language classes (JLPT/TOPIK) available in Nepal.",
        "Direct tie-ups with language schools and universities.",
        "Documentation expert for COE applications.",
        "Pre-departure orientation on culture and lifestyle.",
        "Support for part-time job search tips."
      ]
    }
  }
];

export const SERVICES: Service[] = [
  { 
    id: 'counselling', 
    title: 'Study Abroad Counselling', 
    description: 'Personalized guidance to find your ideal global path.',
    icon: 'MessageSquare'
  },
  { 
    id: 'university', 
    title: 'University Selection', 
    description: 'Expert matching based on your profile and goals.',
    icon: 'GraduationCap'
  },
  { 
    id: 'scholarship', 
    title: 'Scholarship Advice', 
    description: 'Navigating financial aid for your international education.',
    icon: 'Briefcase'
  },
  { 
    id: 'visa', 
    title: 'Visa Documentation', 
    description: 'Step-by-step assistance for seamless visa approval.',
    icon: 'FileText'
  }
];

export const METRICS: Metric[] = [
  { label: 'Students Placed', value: '5000+' },
  { label: 'Education Network', value: '15+ Countries' },
  { label: 'Visa Approval Rate', value: '98%' },
  { label: 'Certified Counsellors', value: '25+' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    studentName: 'Aarya Sharma',
    university: 'University of Melbourne',
    country: 'Australia',
    text: 'San Marina made my dream of studying in Australia a reality. Their guidance was flawless!',
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: '2',
    studentName: 'Sohan KC',
    university: 'UCL',
    country: 'UK',
    text: 'Professional, transparent, and truly student-first. Best consultancy in Nepal.',
    avatar: 'https://picsum.photos/id/65/100/100'
  }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Search: <Search className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  MessageSquare: <MessageSquare className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  PlaneTakeoff: <PlaneTakeoff className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Music: <Music className="w-6 h-6" />,
  Compass: <Compass className="w-6 h-6" />,
  Atom: <Atom className="w-6 h-6" />,
  Library: <Library className="w-6 h-6" />,
  Info: <Info className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  MapPin: <MapPin className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  CreditCard: <CreditCard className="w-5 h-5" />,
  UserCheck: <UserCheck className="w-5 h-5" />
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'How to Prepare for IELTS in 2024',
    excerpt: 'A comprehensive guide on mastering the IELTS exam with the latest strategies and resources.',
    date: 'March 15, 2024',
    category: 'Test Prep',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    readTime: '8 min read'
  }
];

export const TEST_PREP_PROGRAMS: TestPrepProgram[] = [
  {
    id: 'ielts',
    name: 'IELTS Preparation',
    content: {
      heroHeadline: 'Master the IELTS Exam with Expert Guidance',
      heroSubheadline: 'Achieve your target band score with Nepal\'s most comprehensive training program.',
      heroImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200',
      whyChoose: [
        'Experienced and certified trainers.',
        'Extensive practice materials and mock tests.',
        'Personalized feedback on writing and speaking.',
        'Small batch sizes for individual attention.'
      ],
      overview: {
        description: 'The International English Language Testing System (IELTS) is the world\'s most popular English language proficiency test for higher education and global migration.',
        whoShouldTake: 'Students planning to study in English-speaking countries.',
        recognition: 'Accepted by over 11,000 organizations globally.'
      },
      trainingStructure: {
        methodology: 'Our 4-week intensive program covers all four modules of the IELTS exam.',
        steps: [
          { title: 'Diagnostic Test', desc: 'Assessment of current proficiency levels.' },
          { title: 'Module Strategy', desc: 'Learning specific techniques for Reading, Writing, Listening, and Speaking.' },
          { title: 'Practice Sessions', desc: 'Timed practice for each module.' },
          { title: 'Mock Exams', desc: 'Full-length tests under exam conditions.' }
        ]
      },
      keyFeatures: [
        'Latest Cambridge IELTS materials.',
        'Interactive speaking workshops.',
        'Vocabulary and grammar support.',
        'Flexible class timings.'
      ],
      examFormat: {
        sections: [
          { name: 'Listening', duration: '30 mins', focus: 'Understanding main ideas and specific information.' },
          { name: 'Reading', duration: '60 mins', focus: 'Skimming, scanning, and logical argument.' },
          { name: 'Writing', duration: '60 mins', focus: 'Data description and essay writing.' },
          { name: 'Speaking', duration: '11-14 mins', focus: 'Fluency, coherence, and pronunciation.' }
        ],
        totalDuration: 'Approx. 2 hours 45 mins',
        scoring: 'Band score 0-9',
        mode: 'Paper-based or Computer-delivered'
      },
      whoIsItFor: [
        'Undergraduate applicants',
        'Postgraduate applicants',
        'Professional registration seekers',
        'Immigration applicants'
      ],
      beyondSupport: [
        'Exam registration assistance',
        'One-on-one speaking slots',
        'Extra writing reviews',
        'Library access'
      ],
      faqs: [
        { question: 'What is the validity of the IELTS score?', answer: 'IELTS scores are generally valid for two years.' },
        { question: 'Which version of IELTS should I take?', answer: 'IELTS Academic is for university admission, while IELTS General Training is for immigration and work.' }
      ]
    }
  },
  {
    id: 'pte',
    name: 'PTE Academic',
    content: {
      heroHeadline: 'Fast-Track Your Success with PTE Academic',
      heroSubheadline: 'Computer-based English testing made simple with strategic training.',
      heroImage: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=1200',
      whyChoose: [
        'AI-driven scoring practice.',
        'Fast results (usually within 48 hours).',
        'Real exam software experience.',
        'High success rate among students.'
      ],
      overview: {
        description: 'PTE Academic is a computer-based English test that assesses the real-life English skills of non-native speakers.',
        whoShouldTake: 'Students seeking fast results and a fair, computer-scored test.',
        recognition: 'Accepted by thousands of universities and for visa applications in Australia, NZ, and UK.'
      },
      trainingStructure: {
        methodology: 'A data-driven approach focusing on the algorithm of the PTE exam.',
        steps: [
          { title: 'Software Intro', desc: 'Getting familiar with the computer-based interface.' },
          { title: 'Task Templates', desc: 'Mastering task-specific templates for Speaking and Writing.' },
          { title: 'Timed Drills', desc: 'Rapid practice for high-intensity sections.' },
          { title: 'Full Scored Mocks', desc: 'Simulated exams with detailed AI analysis.' }
        ]
      },
      keyFeatures: [
        'Exclusive task-wise templates.',
        'Dedicated computer lab access.',
        'Pronunciation and intonation focus.',
        'Scored practice platform.'
      ],
      examFormat: {
        sections: [
          { name: 'Speaking & Writing', duration: '54-67 mins', focus: 'Fluency and structured writing.' },
          { name: 'Reading', duration: '29-30 mins', focus: 'Multiple choice and re-order paragraphs.' },
          { name: 'Listening', duration: '30-43 mins', focus: 'Dictation and summary writing.' },
          { name: 'Optional Break', duration: 'N/A', focus: 'Current format does not include a break.' }
        ],
        totalDuration: 'Approx. 2 hours',
        scoring: 'Score range 10-90',
        mode: 'Computer-based at a testing center'
      },
      whoIsItFor: [
        'Australian PR applicants',
        'University applicants (UK/Australia)',
        'Fast-track candidates',
        'Students preferring computer scoring'
      ],
      beyondSupport: [
        'Voucher booking discounts',
        'Mock test review sessions',
        'Daily speaking labs',
        'Success strategy workshops'
      ],
      faqs: [
        { question: 'How soon can I get my PTE results?', answer: 'Most results are available within 48 hours.' },
        { question: 'Is PTE easier than IELTS?', answer: 'It depends on individual preference for computer-based vs human-interfaced testing.' }
      ]
    }
  },
  {
    id: 'japanese',
    name: 'Japanese Language',
    content: {
      heroHeadline: 'Start Your Career in Japan with Language Proficiency',
      heroSubheadline: 'Learn Japanese from N5 to N2 with native-level certified instructors.',
      heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
      whyChoose: [
        'JLPT/NAT-TEST focused curriculum.',
        'Cultural orientation sessions.',
        'Experienced instructors with N1/N2 certificates.',
        'Assistance with COE and visa documentation.'
      ],
      overview: {
        description: 'Japanese language proficiency is essential for students and workers planning to build a career in Japan.',
        whoShouldTake: 'Aspiring students for Japanese Language Schools or Universities.',
        recognition: 'Required for all official visas to Japan.'
      },
      trainingStructure: {
        methodology: 'Communicative approach combined with rigorous script mastery.',
        steps: [
          { title: 'Script (Kana)', desc: 'Mastering Hiragana and Katakana.' },
          { title: 'Kanji Mastery', desc: 'Step-by-step introduction to essential Kanji characters.' },
          { title: 'Grammar & Vocab', desc: 'Building the foundation for N5/N4 levels.' },
          { title: 'JLPT Prep', desc: 'Specific preparation for the JLPT or NAT-TEST exams.' }
        ]
      },
      keyFeatures: [
        'Minna no Nihongo curriculum.',
        'Listening labs for accent training.',
        'Regular mock tests.',
        'Free interview preparation.'
      ],
      examFormat: {
        sections: [
          { name: 'Vocabulary', duration: '25 mins', focus: 'Knowledge of words and characters.' },
          { name: 'Grammar/Reading', duration: '50 mins', focus: 'Sentence structure and comprehension.' },
          { name: 'Listening', duration: '30 mins', focus: 'Audio comprehension.' },
          { name: 'Level Based', duration: 'Varies', focus: 'Difficulty increases from N5 to N1.' }
        ],
        totalDuration: 'Approx. 2-3 hours depending on level',
        scoring: 'Passing score depends on the level',
        mode: 'Paper-based'
      },
      whoIsItFor: [
        'Language school applicants',
        'University students',
        'SSW (Specified Skilled Worker) candidates',
        'TITP trainees'
      ],
      beyondSupport: [
        'Interview coaching for schools',
        'COE documentation guidance',
        'Part-time job search tips',
        'Cultural exchange sessions'
      ],
      faqs: [
        { question: 'What is the difference between JLPT and NAT-TEST?', answer: 'JLPT is the official global standard, while NAT-TEST is often used for faster results for visa purposes.' },
        { question: 'How long does it take to reach N5 level?', answer: 'Typically around 150-180 hours of study.' }
      ]
    }
  },
  {
    id: 'toefl',
    name: 'TOEFL Preparation',
    content: {
      heroHeadline: 'Achieve Your American Dream with TOEFL',
      heroSubheadline: 'Comprehensive preparation for the most accepted English test in the USA and Canada.',
      heroImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200',
      whyChoose: [
        'Expert strategies for the iBT format.',
        'Integrated task mastery.',
        'Official TOEFL practice materials.',
        'Personalized feedback on speaking and writing.'
      ],
      overview: {
        description: 'The Test of English as a Foreign Language (TOEFL) is a standardized test to measure the English language ability of non-native speakers wishing to enroll in English-speaking universities.',
        whoShouldTake: 'Students targeting US, Canadian, and other international universities.',
        recognition: 'Accepted by more than 11,000 universities and other institutions in over 190 countries and territories.'
      },
      trainingStructure: {
        methodology: 'Focused training on the four sections of the TOEFL iBT.',
        steps: [
          { title: 'Diagnostic', desc: 'Identify strengths and weaknesses.' },
          { title: 'Skill Building', desc: 'Intensive practice for Reading, Listening, Speaking, and Writing.' },
          { title: 'Test Strategies', desc: 'Time management and question-handling techniques.' },
          { title: 'Simulated Tests', desc: 'Full-length mock exams.' }
        ]
      },
      keyFeatures: [
        'Small class sizes.',
        'Certified instructors.',
        'Latest study materials.',
        'One-on-one doubt clearing.'
      ],
      examFormat: {
        sections: [
          { name: 'Reading', duration: '35 mins', focus: 'Read passages and answer questions.' },
          { name: 'Listening', duration: '36 mins', focus: 'Answer questions about brief lectures or classroom discussions.' },
          { name: 'Speaking', duration: '16 mins', focus: 'Talk about a familiar topic and discuss material you read and heard.' },
          { name: 'Writing', duration: '29 mins', focus: 'Read a passage, listen to a recording, then write your response.' }
        ],
        totalDuration: 'Approx. 2 hours',
        scoring: '0-30 per section, Total 0-120',
        mode: 'Internet-based Test (iBT)'
      },
      whoIsItFor: [
        'Students planning to study in the USA',
        'Scholarship applicants',
        'English-language learners'
      ],
      beyondSupport: [
        'Registration assistance',
        'University selection advice',
        'Score reporting guidance'
      ],
      faqs: [
        { question: 'What is a good TOEFL score?', answer: 'It depends on the university, but generally 80-100 is competitive.' },
        { question: 'How long is the score valid?', answer: 'TOEFL scores are valid for 2 years.' }
      ]
    }
  },
  {
    id: 'oet',
    name: 'OET Preparation',
    content: {
      heroHeadline: 'OET: The English Test for Healthcare Professionals',
      heroSubheadline: 'Validate your English proficiency for a healthcare career abroad.',
      heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
      whyChoose: [
        'Healthcare-specific content.',
        'Trainers with medical background knowledge.',
        'High pass rate for nurses and doctors.',
        'Role-play practice sessions.'
      ],
      overview: {
        description: 'The Occupational English Test (OET) is the English language test for healthcare professionals. It assesses the language communication skills of healthcare professionals who wish to register and practice in an English-speaking environment.',
        whoShouldTake: 'Doctors, Nurses, Dentists, Pharmacists, and other healthcare professionals.',
        recognition: 'Recognized by healthcare boards in the UK, Ireland, Australia, New Zealand, Dubai, Singapore, and more.'
      },
      trainingStructure: {
        methodology: 'Scenario-based learning relevant to your profession.',
        steps: [
          { title: 'Profession Focus', desc: 'Tailored content for your specific healthcare field.' },
          { title: 'Communication Skills', desc: 'Patient interaction and clinical communication.' },
          { title: 'Sub-test Mastery', desc: 'Listening, Reading, Writing, and Speaking strategies.' },
          { title: 'Mock Tests', desc: 'Profession-specific practice tests.' }
        ]
      },
      keyFeatures: [
        'Medical vocabulary focus.',
        'Clinical role-plays.',
        'Referral letter writing practice.',
        'Feedback from OET experts.'
      ],
      examFormat: {
        sections: [
          { name: 'Listening', duration: '45 mins', focus: 'Consultations and health talks.' },
          { name: 'Reading', duration: '60 mins', focus: 'Health-related texts.' },
          { name: 'Writing', duration: '45 mins', focus: 'Referral/discharge letter.' },
          { name: 'Speaking', duration: '20 mins', focus: 'Role-plays based on typical workplace situations.' }
        ],
        totalDuration: 'Approx. 2 hours 50 mins',
        scoring: 'A (Best) to E',
        mode: 'Paper-based, Computer-based, or OET at Home'
      },
      whoIsItFor: [
        'Nurses',
        'Doctors',
        'Dentists',
        'Pharmacists'
      ],
      beyondSupport: [
        'Professional registration guidance',
        'Job placement assistance (via partners)',
        'Visa requirement advice'
      ],
      faqs: [
        { question: 'Is OET easier than IELTS?', answer: 'Many healthcare professionals find it more relevant and manageable as it uses medical context.' },
        { question: 'Which countries accept OET?', answer: 'UK, USA, Australia, New Zealand, Ireland, and others.' }
      ]
    }
  },
  {
    id: 'gre',
    name: 'GRE Preparation',
    content: {
      heroHeadline: 'Ace the GRE for Graduate School Success',
      heroSubheadline: 'Rigorous preparation for Master\'s and PhD programs worldwide.',
      heroImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200',
      whyChoose: [
        'Quantitative reasoning mastery.',
        'Verbal strategy workshops.',
        'Analytical writing feedback.',
        'Adaptive test practice.'
      ],
      overview: {
        description: 'The Graduate Record Examinations (GRE) is a standardized test that is an admissions requirement for many graduate schools in the United States and Canada and few in other countries.',
        whoShouldTake: 'Prospective graduate and business school applicants.',
        recognition: 'Accepted by thousands of graduate and business schools worldwide.'
      },
      trainingStructure: {
        methodology: 'Concept-based learning combined with strategic application.',
        steps: [
          { title: 'Concept Clarity', desc: 'Math and Verbal foundations.' },
          { title: 'Strategy Application', desc: 'Shortcuts and elimination techniques.' },
          { title: 'Sectional Tests', desc: 'Timed drills for each section.' },
          { title: 'Full Mocks', desc: 'Adaptive mock tests to simulate the real exam.' }
        ]
      },
      keyFeatures: [
        'Comprehensive study plan.',
        'Advanced math workshops.',
        'Vocabulary building tools.',
        'AWA essay grading.'
      ],
      examFormat: {
        sections: [
          { name: 'Analytical Writing', duration: '30 mins', focus: 'Analyze an issue.' },
          { name: 'Verbal Reasoning', duration: '41 mins', focus: 'Reading comprehension and vocabulary.' },
          { name: 'Quantitative Reasoning', duration: '47 mins', focus: 'Arithmetic, algebra, geometry, data analysis.' }
        ],
        totalDuration: 'Approx. 1 hour 58 mins (New Shorter GRE)',
        scoring: 'Verbal/Quant: 130-170, Writing: 0-6',
        mode: 'Computer-delivered'
      },
      whoIsItFor: [
        'Master\'s degree applicants',
        'PhD candidates',
        'MBA applicants',
        'Fellowship seekers'
      ],
      beyondSupport: [
        'SOP/LOR writing assistance',
        'University shortlisting',
        'Scholarship application support'
      ],
      faqs: [
        { question: 'Do I need GRE for all US universities?', answer: 'Not all, but many top-tier programs still require or recommend it.' },
        { question: 'How long does it take to prepare?', answer: 'Typically 2-3 months of dedicated study.' }
      ]
    }
  }
];
