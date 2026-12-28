// Featured stories and testimonials. The full list of startups is in portfolio.js.

export const startups = [
  {
    name: 'Eythor Pvt Ltd',
    image: '/images/glbcri/story-eythor.jpg',
    founder: 'Naveen Kumar',
    pitch: 'An automated robot that cleans solar panels.',
    sector: 'Cleantech',
    story: 'Built an Automated Solar Panel Cleaning Robot and secured ₹6.5 lakh through the NIDHI PRAYAS scheme.',
    funding: '₹6.5 lakh',
    featured: true,
  },
  {
    name: 'Blendmest Technologies',
    image: '/images/glbcri/story-blendmest.jpg',
    founder: '',
    pitch: 'Agri drones that monitor crop health and cut labour costs.',
    sector: 'Agritech',
    story: 'Developed an Agri Drone Prototype and received ₹4 lakh in funding.',
    funding: '₹4 lakh',
    featured: true,
  },
  {
    name: 'PHSI Technologies and Research',
    founder: 'Tushar Raj',
    pitch: 'Technology venture incubated at GLBCRI.',
    sector: 'Deeptech',
    story: 'Received a ₹5 lakh grant under the UP Startup Policy in August 2026.',
    funding: '₹5 lakh',
    featured: true,
  },
  {
    name: 'Shararat Ventures',
    founder: 'Avinash Sharma',
    pitch: 'A fun, comfort-first loungewear and sleepwear brand.',
    sector: 'D2C',
    story: 'Shararat blends playful design with cozy fabrics. Founded in 2016 by Shanky and Avinash.',
    featured: true,
    spotlight: true,
  },
  {
    name: 'Zielony',
    founder: 'Pawan K Gupta',
    pitch: 'Air purifiers and conditioners.',
    sector: 'Cleantech',
    story: 'Honoured with the Global Sustainability Award 2025.',
    featured: true,
  },
]

// Quotes as published on glbcri.org. Only add real quotes, with the founder's permission.
export const testimonials = [
  {
    quote: 'I am immensely grateful to be incubated at GLBCRI. The ecosystem here has provided me with invaluable support, resources, and guidance that have significantly contributed to the growth and direction of my entrepreneurial journey.',
    name: 'Abhishek Agarwal',
    role: 'Founder, Mali Kaka India',
  },
  {
    quote: 'Being a part of this vibrant community has not only accelerated my venture’s progress but also expanded my vision as an entrepreneur. I sincerely thank the Incubation Center for believing in our potential and offering a platform where innovation is nurtured and ideas are transformed into impact.',
    name: 'Nilesh Mishra',
    role: 'Founder, Ratnaveena Productions',
  },
]

// Alumni founders from glbcri.org/Students-Entrepreneurs.php (read 6 Dec 2026).
export const alumniFounders = [
  ['Saurabh Sarkar', 'Carbonara, Seattle, USA', 'Co-Founder & CTO'],
  ['Garvit Bindal', 'Pinnaxis', 'Partner & Assoc. Director'],
  ['Aayush Mehra', 'Eezylife Systems', 'Director'],
  ['Hemant Katiyal', 'Dhangaurd, Dubai', 'Founder'],
  ['Vinay Chaturvedi', 'Dazeworks', 'Co-Founder'],
  ['Arpit Varshney', 'SIA Manufacturing', 'Director'],
  ['Kajal Srivastava', 'Nadipulse Diagnostics', 'Founder'],
  ['Alok Tripathi', 'EV Minda Pvt Ltd', 'Co-Founder'],
  ['Nikky Kumar Jha', 'SaptKrishi Scientific Pvt', 'Co-Founder'],
  ['Arjun Kapoor', 'Stockarea', 'Co-Founder & COO'],
  ['Nilesh Mishra', 'Ratnaveena Productions Pvt Ltd', 'Director'],
  ['Nayab', 'Naturagro Harvest Pvt Ltd', 'Director'],
  ['Harpreet', 'View Thru Clothbuddy LLP', 'Director'],
  ['Garvit Singh Rana', 'Digimoga Reinnovations LLP', 'Director'],
  ['Guneet Sharma', 'Anantakarma Technologies Pvt Ltd', 'Director'],
  ['Praveen', 'Dream Provider Pvt Ltd', 'Director'],
  ['Awadhesh Chaudhary', 'Dream Provider Pvt Ltd', 'Director'],
  ['Pawan K Gupta', 'Zielony Air Purifier And Conditioner Pvt Ltd', 'Director'],
  ['Priyansh Mishra', 'KPB Supports Solutions Pvt Ltd', 'Director'],
].map(([name, company, role]) => ({ name, company, role }))

// Logos from the "Our Incubatee Startups" strip on glbcri.org (names not labelled there).
export const startupLogos = [
  { src: '/images/glbcri/su-biocrust.jpg', alt: 'BioCrust' },
  { src: '/images/glbcri/su-auspice.jpg', alt: 'Auspice Social' },
  { src: '/images/glbcri/su-antrix.jpg', alt: 'Antrix Networks' },
  { src: '/images/glbcri/su-doccy.jpg', alt: 'Doccy Health' },
  { src: '/images/glbcri/su-gsystems.jpg', alt: 'G Systems' },
  { src: '/images/glbcri/su-krologix.jpg', alt: 'Krologix' },
  { src: '/images/glbcri/su-malikaka.jpg', alt: 'Mali Kaka' },
  { src: '/images/glbcri/su-startup8.jpg', alt: 'GLBCRI incubated startup' }, // CONFIRM name
  { src: '/images/glbcri/su-tepload.jpg', alt: 'Tepload' },
  { src: '/images/glbcri/su-startup10.jpg', alt: 'GLBCRI incubated startup' }, // CONFIRM name
]
