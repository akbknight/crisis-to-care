type Resource = { name: string; description: string; who: string; expect: string; link: string; emailTemplate?: string };
type Pathway = { title: string; description: string; resources: Resource[] };

export const NAVIGATOR_PATHWAYS: Record<string, Pathway> = {
  'care': {
    title: 'Stress, Sadness or Worry',
    description: "I'm not okay, and I'd like to talk to someone trained to help.",
    resources: [
      {
        name: 'AU Counseling Center',
        description: 'Counselors for AU students. Call 202-885-3500 to make an appointment.',
        who: 'Any AU student',
        expect: 'Someone asks what is going on and helps you find the right kind of support.',
        link: 'https://www.american.edu/student-affairs/counseling/'
      },
      {
        name: 'AU ProtoCall',
        description: 'The crisis line for AU students. Call 202-885-7979.',
        who: 'AU students who need to talk to someone now',
        expect: 'A trained person answers the phone. If your life is in danger, call 911 first.',
        link: 'https://www.american.edu/student-affairs/counseling/'
      }
    ]
  },
  'money': {
    title: 'Money/Financial Stress',
    description: "I'm worried about financial aid, paying for books, or emergency costs at AU.",
    resources: [
      {
        name: 'AU Financial Aid & Emergency Grants',
        description: 'Assistance for students facing unexpected financial hardships. They offer emergency aid for books, housing, and food.',
        who: 'Any student facing immediate financial strain',
        expect: 'Usually requires a brief explanation of hardship. Decisions can be quick in emergencies.',
        emailTemplate: "Subject: Emergency Financial Assistance Inquiry - [Your Name]\n\nDear Financial Aid Team,\n\nI am reaching out as a first-generation student facing unexpected financial hardship. I would like to inquire about emergency grant options as I'm currently struggling to [reason]. Thank you for your support.\n\nBest,\n[Your Name]",
        link: 'https://www.american.edu/financialaid/'
      },
      {
        name: 'The Market (AU Food Pantry)',
        description: 'Free food and hygiene products for AU students. Completely confidential.',
        who: 'Any AU student in need of food or basic supplies',
        expect: 'Confidential walk-in during open hours; no appointment needed.',
        link: 'https://www.american.edu/student-affairs/the-market/'
      }
    ]
  },
  'academic': {
    title: 'Academic Struggles',
    description: "I'm falling behind in my classes or I'm struggling with the Kogod curriculum.",
    resources: [
      {
        name: 'Kogod Academic Advising',
        description: 'Personalized advising to help you manage your business school coursework and degree requirements.',
        who: 'Kogod School of Business students',
        expect: 'Schedule an appointment online; focus on degree planning and success strategies.',
        emailTemplate: "Subject: Request for Academic Success Meeting - [Your Name]\n\nDear Advisor,\n\nI am a first-gen student in Kogod. I'm finding my current courses very challenging and would like to discuss my academic plan and potential support. Thank you.\n\nBest,\n[Your Name]",
        link: 'https://www.american.edu/kogod/advising/'
      },
      {
        name: 'AU Writing Center & Tutoring',
        description: 'Free one-on-one sessions for any subject or writing project.',
        who: 'Any AU student needing academic support',
        expect: 'Schedule online via WC Online; bring your assignment prompt.',
        link: 'https://www.american.edu/provost/academic-access/writing-center.cfm'
      }
    ]
  },
  'identity': {
    title: 'Belonging & Identity',
    description: "I'm looking for community, First-Gen Eagle peers, or support for international student life.",
    resources: [
      {
        name: 'Center for Diversity & Inclusion (CDI)',
        description: 'Hub for first-gen students, students of color, and the LGBTQ+ community. Home of the First-Gen Eagle programs.',
        who: 'First-gen students, international students, and anyone looking for inclusive community',
        expect: 'Safe space to study, hang out, and meet mentors who share your identity.',
        emailTemplate: "Subject: Inquiry about First-Gen Student Programs\n\nHi CDI Team,\n\nI'm looking to connect with other first-gen students on campus. Could you share more about your programs and how I can get involved? Thank you.\n\nBest,\n[Your Name]",
        link: 'https://www.american.edu/student-affairs/cdi/'
      },
      {
        name: 'ISSS (International Student Support)',
        description: 'Specialized support for visa status, cultural adjustment, and legal requirements for international students.',
        who: 'International students on F-1 or J-1 visas',
        expect: 'Drop-in hours for quick questions; appointments for complex visa/employment matters.',
        emailTemplate: "Subject: Question about Visa/Status - [Your Name]\n\nDear ISSS Advisor,\n\nI have a question regarding my status and would like to schedule an appointment. Thank you for your help.\n\nBest regards,\n[Your Name]",
        link: 'https://www.american.edu/isss/'
      }
    ]
  }
};

