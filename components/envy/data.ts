// Every line here comes from envysalonandspa.ca, the salon's own photos and reels, or published Google reviews.
export const services = [
  {
    n: "01",
    name: "Balayage and colour",
    body: "Balayage, ombré, highlights and dimensional colour: Envy's specialty, from soft lived-in blends to full colour transformations.",
    img: "/images/work-04.jpg",
    alt: "Copper brown colour with soft layers, finished at Envy",
  },
  {
    n: "02",
    name: "Haircuts and styling",
    body: "Precision cuts, face framing layers, curtain bangs and blow dry styling, shaped to your face and the way you wear your hair day to day.",
    img: "/images/work-08.jpg",
    alt: "Long dark layers with curtain bangs, cut and styled at Envy",
  },
  {
    n: "03",
    name: "Hair spa treatments",
    body: "Nourishing hair spa rituals: scalp detox, deep conditioning and repair focused treatments that bring back strength and shine.",
    img: "/images/blowout-in-chair.jpg",
    alt: "Client in the chair with round brushes set for a smooth blowout",
  },
  {
    n: "04",
    name: "Makeup",
    body: "Makeup for weddings, special events and everyday glamour, applied to enhance your natural features.",
    img: "/images/work-09.jpg",
    alt: "Full glam makeup with voluminous curls, done at Envy",
  },
  {
    n: "05",
    name: "Facials",
    body: "Customized facial treatments focused on deep cleansing, hydration and a healthy, natural glow.",
    img: "",
    alt: "",
  },
  {
    n: "06",
    name: "Waxing",
    body: "Gentle, effective waxing with premium wax suited to sensitive skin, for smooth and lasting results.",
    img: "",
    alt: "",
  },
];

export const packages = [
  { name: "Basic", price: "99", blurb: "A polished refresh for everyday beauty needs.", items: ["Haircut", "Blow dry style", "Consultation"] },
  { name: "Deluxe", price: "299", blurb: "Balanced care with colour and conditioning essentials.", items: ["Signature haircut", "Global colour", "Deep conditioning"], featured: true },
  { name: "Premium", price: "549", blurb: "A complete beauty ritual with advanced treatments.", items: ["Balayage and highlights", "Signature haircut", "Hair spa treatment"] },
];

export const reels = [
  { src: "/videos/reel-transformation.mp4", poster: "/images/reel-transformation-poster.jpg", title: "Before, then balayage" },
  { src: "/videos/reel-reveal.mp4", poster: "/images/reel-reveal-poster.jpg", title: "The reveal" },
  { src: "/videos/reel-curtain.mp4", poster: "/images/reel-curtain-poster.jpg", title: "Curtain bangs and movement" },
  { src: "/videos/reel-blonde.mp4", poster: "/images/reel-blonde-poster.jpg", title: "Bright blonde, softly layered" },
];

export const gallery = [
  { src: "/images/work-07.jpg", alt: "Long caramel balayage with face framing layers", caption: "Caramel balayage" },
  { src: "/images/work-01.jpg", alt: "Glossy dark curls with soft volume", caption: "Bouncy blowout" },
  { src: "/images/work-05.jpg", alt: "Brown layers with warm dimensional colour", caption: "Dimensional brunette" },
  { src: "/images/sleek-bob.jpg", alt: "Smooth chin length bob with a rich brown finish", caption: "Polished bob" },
  { src: "/images/work-06.jpg", alt: "Long feathered layers with honey brown ends", caption: "Feathered layers" },
  { src: "/images/work-03.jpg", alt: "Dark hair with big voluminous curls", caption: "Volume and curl" },
  { src: "/images/work-04.jpg", alt: "Copper brown colour with soft layers", caption: "Copper glow" },
  { src: "/images/work-08.jpg", alt: "Long dark layers with curtain bangs", caption: "Curtain bangs" },
  { src: "/images/work-02.jpg", alt: "Dark curls framing the face", caption: "Soft curls" },
  { src: "/images/work-10.jpg", alt: "Long sleek dark layers with movement", caption: "Sleek length" },
];

export const reviews = [
  { quote: "I got face-framing layers done by Vijayeta, and I absolutely love how they turned out. She understood exactly what I wanted and gave me a haircut that beautifully suits my face shape.", author: "Nivedita Sharma" },
  { quote: "My balayage turned out exactly the way I wanted—it exceeded my expectations. The color was blended beautifully and looked so natural.", author: "Dina Reji" },
  { quote: "I have been going to Envy for probably 10 years now and I love this place. Vijetha is extremely knowledgeable and very friendly.", author: "Subha Anilkumar" },
  { quote: "She listened patiently to my concerns and requirements, then shared her expert opinion on how to achieve what I wanted. She did a great job—beyond my expectations!", author: "Saiema Khan" },
  { quote: "Got my balayage done here twice by Vijeta and Payal! Their work is outstanding and they listen to exactly what you want for your hair!", author: "Khushi Patel" },
  { quote: "Vijayeta is very professional, friendly, and knowledgeable. She takes the time to understand what you want and gives great advice.", author: "Amruta Nayak" },
];

export const featured = {
  quote: "Her vision is better than your own & trusting her with the colour has gotten me so many compliments!",
  author: "Saminah Saiyed",
};

export const faqs = [
  { q: "How do I book an appointment?", a: "Book online through Envy's Setmore page, or call the salon at 416 740 5231." },
  { q: "What are the opening hours?", a: "Monday and Wednesday to Saturday, 10:00 am to 7:30 pm. Sunday, 11:00 am to 5:00 pm. Closed on Tuesdays." },
  { q: "Where is the salon?", a: "2397 Finch Ave W, North York, ON M9M 2X1." },
  { q: "How are packages priced?", a: "Packages start at $99, $299 and $549. Prices may vary with hair length, thickness and extra requirements, so Vijayeta confirms an accurate quote at your consultation." },
];

export const hours = [
  { d: "Monday", t: "10:00 am to 7:30 pm", i: 1 },
  { d: "Tuesday", t: "Closed", i: 2 },
  { d: "Wednesday", t: "10:00 am to 7:30 pm", i: 3 },
  { d: "Thursday", t: "10:00 am to 7:30 pm", i: 4 },
  { d: "Friday", t: "10:00 am to 7:30 pm", i: 5 },
  { d: "Saturday", t: "10:00 am to 7:30 pm", i: 6 },
  { d: "Sunday", t: "11:00 am to 5:00 pm", i: 0 },
];
