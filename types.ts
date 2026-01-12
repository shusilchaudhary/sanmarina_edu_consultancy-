
export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  fullContent?: DestinationDetailInfo;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  university: string;
  country: string;
  text: string;
  avatar: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface TestPrepContent {
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  whyChoose: string[];
  overview: {
    description: string;
    whoShouldTake: string;
    recognition: string;
  };
  trainingStructure: {
    methodology: string;
    steps: { title: string; desc: string }[];
  };
  keyFeatures: string[];
  examFormat: {
    sections: { name: string; duration: string; focus: string }[];
    totalDuration: string;
    scoring: string;
    mode: string;
  };
  whoIsItFor: string[];
  beyondSupport: string[];
  faqs: FAQ[];
}

export interface TestPrepProgram {
  id: string;
  name: string;
  content: TestPrepContent;
}

export interface DestinationDetailInfo {
  seoTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubHeadline: string;
  whyStudy: string[];
  universities: {
    category: string;
    list: string[];
  }[];
  courses: string[];
  costs: {
    item: string;
    range: string;
  }[];
  scholarships: string[];
  admissionRequirements: string[];
  visaProcess: string[];
  workRights: string;
  postStudyWork: string;
  popularCities?: {
    name: string;
    description: string;
    jobs: string;
    cost: string;
  }[];
  studyOptions?: {
    degree: string;
    duration: string;
    requirement: string;
  }[];
  whyUs?: string[];
}

export interface ScholarshipDetailInfo {
  universities: string[];
  checklist: string[];
  process: string[];
  coverage: string;
  eligibility: string[];
  eligiblePrograms: string[];
  popularCourses: string[];
  whyStudyHere: string[];
  stats: {
    tuition: string;
    livingCost: string;
    workRights: string;
  };
  faqs: FAQ[];
  visaRequirements: string[];
  postStudyWork: string;
}

export interface ScholarshipInfo {
  id: string;
  country: string;
  title: string;
  description: string;
  details: string[];
  image: string;
  icon: string;
  fullDetails?: ScholarshipDetailInfo;
}
