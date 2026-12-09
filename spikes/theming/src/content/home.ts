// Home page content, copied from public.bamit.org on 2026-12-09
// (decision 0004 approves BAMIT content in this repository).
// Images are linked from the current site's CDN for this spike only;
// the content import phase copies them into the repository.

const cdn = 'https://images.squarespace-cdn.com/content/v1/57830e73e4fcb5fc319f1fe6/';

export const heroImage = `${cdn}1468821245218-PNZOR4EYPPZZWDBB5K35/ring1.jpg?format=2500w`;
export const missionImage = `${cdn}1468822541711-9JE8AT4BIGKU0IHLD8U0/image-asset.jpeg?format=1500w`;

export const nav = [
  { label: 'Who We Are', href: '#/' },
  { label: 'Highlights', href: '#/' },
  { label: 'Make an Impact', href: '#/' },
  { label: 'K12 STEM', href: 'https://bamitk12stem.org/' },
  { label: 'Travel', href: '#/' },
  { label: 'Legacy', href: '#/' },
  { label: 'Blog', href: 'https://medium.com/bamit-review' },
  { label: 'Join', href: '#/' },
  { label: 'Donate', href: '#/' },
];

export const mission = {
  label: 'Our Mission',
  title: 'We are fostering an inclusive environment for shared learning.',
  body: [
    'We are a vibrant collective of diverse, creative, and mission-driven MIT alumni who are dedicated to empowering the next generation of diverse leaders and change agents. Our mission is to support the professional and personal development of the Black community at MIT - with a special focus on the recruitment, development and successful graduation of Black undergraduate and graduate students - and to amplify the voice of all Black alumni who are committed to leadership, innovation, and positive social transformation. We will never stop marching for justice.',
    'We fulfill our mission by providing programs and initiatives for the Black community at MIT:',
  ],
  programs: [
    'We support recruiting candidates of color through events like the Black Graduate Celebration and the Ebony Affair where newly admitted students meet current students, alumni, staff and faculty.',
    'We work along with MIT admissions to recruit and train more Educational Counselors who work with local schools and recruit students who can be successful at MIT.',
    'We provide support to help current students be successful through programs such as our Research Slam.',
    'We connect with the African Diaspora fostering cross-cultural understanding, identifying collaboration opportunities, and enhancing organizational strategies through our travel program trips to Ghana and South Africa.',
    'We conduct Pi Day K-12 STEM activities in urban schools and for students of color.',
    'We foster alumni connections through information sessions, and networking events and highlight Black Alumni activities and updates through mailings and newsletters.',
    'We maintain regular contact and communication with our Black student groups and collaborate with the MITAA and the MIT administration to advocate for the Black community.',
  ],
};

export const vision = {
  label: 'Our Vision',
  title: 'We are mobilizing a passionate community of diverse innovators.',
  body: [
    'As an alumni network, BAMIT enjoys a strong presence in all regions of the United States with a growing membership organized by local chapters. We host local alumni events, coordinate regional mixers, plan substantive educational programs, and organize an annual leadership conference at MIT, all geared toward empowering the Black alumni of MIT and their surrounding communities.',
    'Through our email newsletter and digital publications, we share empowering stories and inspiring initiatives from the Black MIT community, both on and off campus. Our growing network provides our family with access to exclusive networking and professional development events, engagement with an intimate collective of high-achieving Black professionals, unique community service and mentoring opportunities across the country, and selected leadership development programs.',
    'Our corporate sponsors and community sponsors support our rich programming and bold initiatives at MIT and beyond. Together, we impact diversity, inclusion, social justice, and a plethora of other important issues pertinent to Black communities across America. We are committed to leadership and devoted to change.',
  ],
};

export const organization = [
  { title: 'Members.', text: 'We invest our time and creativity to empower the Black community at MIT, and foster an inclusive environment for diverse communities around the world.', link: 'Learn more' },
  { title: 'Events.', text: 'We host enriching events that educate the community on critical issues impacting Black students and alumni, all geared toward promoting positive social change.', link: 'See upcoming events' },
  { title: 'Legacy.', text: 'We build upon a rich history of Black dreamers and innovators at MIT that are not only leaders in STEM, but also advocates for social justice.', link: 'Explore our history' },
];

export interface Person {
  name: string;
  degrees: string;
  roles: string[];
  photo: string;
}

const p = (name: string, degrees: string, roles: string[], photo: string): Person => ({
  name,
  degrees,
  roles,
  photo: `${cdn}${photo}?format=500w`,
});

export const leadership: Person[] = [
  p('Darcy Prather', 'SB ’91', ['Board Chair'], '1787537519682-TKNK2ESYCKPSUNKHUST9/darcy%2Bprather.webp'),
  p('Danielle Geathers', 'SB ’22', ['Board Vice-Chair', 'Fundraising Co-Chair'], '1787537527985-R4LKDVU4G8YRUQK0V9MN/danielle%2Bgeathers.webp'),
  p('Rosita Parker', 'SB ’75 SM ’76', ['Treasurer', 'Communications Co-Chair', 'Finance Chair', 'Governance Chair'], '1787709316030-U1XRWHJCI9XDAT7GLVE5/Rosita%2BParker_%2Bcrop01.webp'),
  p('Catherine Holden', 'SB ’75', ['Recording Secretary', 'External Nominations Chair'], '1735261816290-U6RXV5BUOE9EOG8843BF/holden+straight+cropped.jpg'),
  p('Rocklyn Clarke', 'SB ’80', ['Clerk'], '1773941738905-638K995L9KFN84HFF3LY/Rocklyn.jpg'),
  p('Kofi Blake', 'SB ’21', ['Director', 'Outreach and Engagement Co-Chair', 'Programming Co-Chair'], '1787537889239-BNT9SA60X91YIC3BSYKX/kofi%2Bblack.webp'),
  p('Debra Carlton, MD', 'SB ’75', ['Director'], '1714509002638-WNCPT4GBH0Q6TOGYWR5V/carlton.png'),
  p('Lincoln Chandler', 'SM ’05, Ph.D. ’08', ['Director', 'Membership Co-Chair'], '1714509002437-A6ESEBK0UP70Q47NZ0NP/chandler.jpg'),
  p('Crystal Dixon', 'SB ’90', ['Director', 'K-12 STEM Chair'], '1787537860930-L9QSBDRU1A6O6KXGHJU0/crystal_dixon.webp'),
  p('Anthony Fedd', 'SM ’98', ['Director'], '1787709607708-MAMXX72HD5VNZM21LTIW/anthony%2Bfedd.webp'),
  p('Kenneth Granderson', 'SB ’85', ['Director', 'Communications Co-Chair'], '1787538864886-32GP0E23OLTPOKMDPAE8/kenneth%2Bgranderson.webp'),
  p('Kimberly Jackson', 'SB ’93', ['Director'], '1787709630061-VQ6PH13A71ZUVN1O7PA1/kimberly%2Bjackson.webp'),
  p('Devin Johnson', 'SB ’22', ['Director', 'Outreach and Engagement Co-Chair'], '1787538161665-3WI0VMBH82CQHBIVC597/devin%2Bjohnson.webp'),
  p('Naomi Michael', 'SB ’22', ['Director', 'Fundraising Co-Chair'], '1787538173895-CRX06U7SK6Q4I8JUVORV/naomi%2Bmichael.webp'),
  p('Samuel Nixon Jr.', 'SB ’77', ['Director'], '1787709755056-YQAK9RKC65JJSTQVJFS3/sam%2Bnixon.webp'),
  p('Myles Noel', 'SB ’24', ['Director', 'Membership Co-Chair'], '1787538183287-JSGCDZSZWEH5V49CAMIO/myles%2Bnoel.webp'),
];

export const quote = {
  text: 'Never underestimate the power of dreams & the influence of the human spirit. We are all the same in this notion: The potential for greatness lives within each of us.',
  cite: 'Wilma Rudolph, American Olympic Gold Medalist',
};

export const footer = {
  legal: 'The Black Alumni(ae) of MIT is a tax-exempt public charity under Section 501(c)(3) of the Internal Revenue Code. Contributions to BAMIT are tax deductible to the extent provided by law.',
  primary: ['Who We Are', 'Highlights', 'Events', 'Legacy', 'Blog', 'Join', 'Donate'],
  secondary: ['By-Laws', 'Code of Ethics', 'Committees', 'Newsletter Archives', 'Annual Reports', 'Contact Us'],
};
