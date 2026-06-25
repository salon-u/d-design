export const BRAND = {
  name: 'D Design Architects Studio',
  tagline: 'Transforming Spaces Into Timeless Experiences',
  phone: '082184 94100',
  whatsapp: '918218494100',
  email: 'hello@aureainteriors.com',
  address: 'Near Shop-F6, Cloth Market, Block-12, Near Max Mall',
  city: 'Jaipur',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0066!2d77.609!3d12.972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA3N8KwMzYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
  social: {
    instagram: 'https://instagram.com/architect_prem',
    facebook: '#',
    pinterest: '#',
    linkedin: '#',
  },
};

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  image: string;
  benefits: string[];
  includes: string[];
  startingPrice: string;
  category: string;
}

export const services: Service[] = [
  {
    id: '1',
    slug: 'residential-interior-design',
    title: 'Residential Interior Design',
    shortDesc: 'Create a home that reflects your personality with our bespoke residential interior design services.',
    fullDesc: 'Our residential interior design service transforms your house into a personalized sanctuary. We work closely with you to understand your lifestyle, preferences, and aspirations, then create spaces that are both beautiful and functional. From concept to completion, every detail is carefully curated to reflect your unique taste.',
    icon: 'Home',
    image: 'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Personalized design tailored to your lifestyle', 'Optimal space utilization', 'Premium material recommendations', '3D visualization before execution', 'End-to-end project management'],
    includes: ['Initial consultation & space assessment', 'Concept development & moodboards', '2D floor plans & 3D renders', 'Material & color palette selection', 'Furniture layout & procurement', 'Project execution & supervision', 'Final styling & handover'],
    startingPrice: '₹8,00,000',
    category: 'Residential',
  },
  {
    id: '2',
    slug: 'modular-kitchen-design',
    title: 'Modular Kitchen Design',
    shortDesc: 'Functional, stylish modular kitchens designed for the modern home with premium finishes.',
    fullDesc: 'Our modular kitchen designs combine functionality with aesthetics to create cooking spaces that inspire. We offer a wide range of layouts, materials, and finishes—from contemporary minimalist to warm traditional styles. Every kitchen is designed for maximum efficiency, storage, and visual appeal.',
    icon: 'ChefHat',
    image: 'https://images.pexels.com/photos/7031211/pexels-photo-7031211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Custom layouts for any space', 'Premium hardware & fittings', 'Soft-close mechanisms', 'Water-resistant materials', 'Easy maintenance finishes'],
    includes: ['Kitchen space analysis', 'Layout design & 3D visualization', 'Countertop & backsplash selection', 'Cabinet design & hardware selection', 'Appliance integration planning', 'Installation & quality check'],
    startingPrice: '₹3,50,000',
    category: 'Kitchen',
  },
  {
    id: '3',
    slug: 'living-room-interiors',
    title: 'Living Room Interiors',
    shortDesc: 'Design living rooms that make lasting impressions with elegant furnishings and decor.',
    fullDesc: 'The living room is the heart of your home—a space where memories are made and guests are welcomed. Our designers create living rooms that balance comfort with sophistication, incorporating the perfect blend of furniture, lighting, textures, and art to create an inviting atmosphere.',
    icon: 'Sofa',
    image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Statement furniture curation', 'Ambient lighting design', 'Custom wall treatments', 'Art & accessory styling', 'Smart home integration ready'],
    includes: ['Space assessment & concept design', 'Furniture selection & custom pieces', 'Lighting plan & fixture selection', 'Wall treatment & painting', 'Window treatment design', 'Accessory & art curation', 'Final styling & arrangement'],
    startingPrice: '₹4,00,000',
    category: 'Residential',
  },
  {
    id: '4',
    slug: 'bedroom-interiors',
    title: 'Bedroom Interiors',
    shortDesc: 'Transform your bedroom into a serene retreat with our thoughtful design approach.',
    fullDesc: 'Your bedroom should be a peaceful retreat from the world. We design bedrooms that promote relaxation and restful sleep while reflecting your personal style. From luxurious master suites to cozy guest rooms and vibrant kids\' bedrooms, we create spaces that feel both intimate and elegant.',
    icon: 'Bed',
    image: 'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Calming color palettes', 'Ergonomic furniture placement', 'Optimal storage solutions', 'Premium bedding recommendations', 'Mood lighting design'],
    includes: ['Bedroom layout planning', 'Bed & wardrobe design', 'Lighting & ambiance design', 'Flooring & wall finishes', 'Window treatments', 'Storage optimization', 'Decor & styling'],
    startingPrice: '₹3,00,000',
    category: 'Bedroom',
  },
  {
    id: '5',
    slug: 'office-interior-design',
    title: 'Office Interior Design',
    shortDesc: 'Create productive, inspiring workspaces that boost employee morale and brand identity.',
    fullDesc: 'A well-designed office can significantly impact productivity, creativity, and employee well-being. We design office spaces that reflect your brand identity while creating functional, comfortable work environments. From open-plan layouts to private cabins and collaborative zones, every element is designed with purpose.',
    icon: 'Building2',
    image: 'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Brand-aligned design language', 'Ergonomic workstation design', 'Acoustic planning', 'Collaborative zone design', 'Green & sustainable elements'],
    includes: ['Workplace assessment', 'Space planning & zoning', 'Furniture & workstation design', 'Reception & lounge areas', 'Conference room design', 'Lighting & acoustic solutions', 'Branding integration'],
    startingPrice: '₹6,00,000',
    category: 'Commercial',
  },
  {
    id: '6',
    slug: 'commercial-interior-design',
    title: 'Commercial Interior Design',
    shortDesc: 'Elevate your business space with interiors that attract customers and build brand presence.',
    fullDesc: 'From retail stores and restaurants to showrooms and hospitality venues, our commercial interior design services create spaces that drive business success. We understand the unique requirements of commercial spaces—customer flow, brand experience, durability, and compliance—and design accordingly.',
    icon: 'Store',
    image: 'https://images.pexels.com/photos/7511755/pexels-photo-7511755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Customer flow optimization', 'Brand experience design', 'Durable commercial-grade materials', 'Compliance & safety standards', 'Revenue-driving layouts'],
    includes: ['Business consultation', 'Customer journey mapping', 'Space planning & design', 'Material & finish selection', 'Signage & branding elements', 'Lighting design', 'Project execution & handover'],
    startingPrice: '₹10,00,000',
    category: 'Commercial',
  },
  {
    id: '7',
    slug: 'renovation-makeover',
    title: 'Renovation & Makeover',
    shortDesc: 'Breathe new life into existing spaces with our comprehensive renovation services.',
    fullDesc: 'Whether you want to update a single room or transform your entire property, our renovation services deliver stunning results. We handle everything from structural changes and electrical work to new finishes and furnishings, ensuring a seamless transformation that exceeds your expectations.',
    icon: 'Hammer',
    image: 'https://images.pexels.com/photos/6890394/pexels-photo-6890394.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Structural assessment included', 'Modern upgrades & smart features', 'Minimal disruption approach', 'Budget-conscious solutions', 'Quality craftsmanship guarantee'],
    includes: ['Site assessment & feasibility study', 'Demolition & structural work', 'Electrical & plumbing upgrades', 'Flooring & wall treatments', 'Kitchen & bathroom renovation', 'New furniture & fixtures', 'Final inspection & handover'],
    startingPrice: '₹5,00,000',
    category: 'Renovation',
  },
  {
    id: '8',
    slug: 'furniture-decor-styling',
    title: 'Furniture & Decor Styling',
    shortDesc: 'Curate the perfect collection of furniture and decor to elevate your interiors.',
    fullDesc: 'Our furniture and decor styling service helps you select and arrange the perfect pieces to complement your space. Whether you need to furnish a new home or refresh your existing interiors, our stylists curate collections that tell your story and create visual harmony.',
    icon: 'Palette',
    image: 'https://images.pexels.com/photos/8092433/pexels-photo-8092433.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Access to exclusive furniture brands', 'Custom furniture design available', 'Art & accessory curation', 'Color & texture coordination', 'Seasonal refresh packages'],
    includes: ['Style consultation', 'Furniture selection & sourcing', 'Custom piece design', 'Art & accessory curation', 'Arrangement & placement', 'Final styling session'],
    startingPrice: '₹2,00,000',
    category: 'Residential',
  },
  {
    id: '9',
    slug: 'space-planning',
    title: 'Space Planning',
    shortDesc: 'Maximize every square foot with intelligent space planning and layout optimization.',
    fullDesc: 'Space planning is the foundation of great interior design. Our experts analyze your space, understand your needs, and create layouts that maximize functionality while maintaining aesthetic appeal. Whether it\'s a compact apartment or a sprawling villa, we make every square foot count.',
    icon: 'Layout',
    image: 'https://images.pexels.com/photos/7836571/pexels-photo-7836571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Optimal traffic flow', 'Maximum space utilization', 'Zoning for different activities', 'Future-proof layouts', 'Vastu & Feng Shui considerations'],
    includes: ['Detailed site measurement', 'Space analysis report', 'Multiple layout options', '2D & 3D floor plans', 'Furniture placement planning', 'Zoning recommendations'],
    startingPrice: '₹1,50,000',
    category: 'Residential',
  },
  {
    id: '10',
    slug: 'turnkey-interior-solutions',
    title: 'Turnkey Interior Solutions',
    shortDesc: 'Complete end-to-end interior solutions — from design concept to move-in ready spaces.',
    fullDesc: 'Our turnkey interior solution is the ultimate hassle-free experience. We handle everything from initial design consultation to the final walk-through—design, procurement, execution, and styling. Just hand us the keys, and we\'ll deliver your dream space, ready to live in.',
    icon: 'Key',
    image: 'https://images.pexels.com/photos/34538288/pexels-photo-34538288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    benefits: ['Single point of contact', 'Fixed timeline guarantee', 'Budget transparency', 'Quality assurance checks', 'Move-in ready delivery'],
    includes: ['Complete design package', 'All civil & structural work', 'Electrical & plumbing', 'False ceiling & lighting', 'Modular furniture & wardrobes', 'Kitchen & bathroom fit-out', 'Painting & wall treatments', 'Final cleaning & handover'],
    startingPrice: '₹12,00,000',
    category: 'Residential',
  },
];

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  image: string;
  images: string[];
  area: string;
  duration: string;
  budget: string;
  clientReq: string;
  designConcept: string;
  materials: string[];
  timeline: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'luxury-apartment-whitefield',
    title: 'Luxury Apartment Interior',
    location: 'Whitefield, Bangalore',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/7546323/pexels-photo-7546323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7031211/pexels-photo-7031211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '2,400 sq.ft.',
    duration: '14 weeks',
    budget: '₹28,00,000 - ₹32,00,000',
    clientReq: 'The client wanted a modern luxury apartment that feels spacious and warm. They desired clean lines with earthy tones, statement lighting, and custom storage solutions for a family of four.',
    designConcept: 'We drew inspiration from contemporary European design blended with warm Indian aesthetics. The palette centered around soft beiges, warm greys, and touches of brass, creating a sophisticated yet inviting atmosphere.',
    materials: ['Italian marble flooring', 'Teak wood veneer paneling', 'Brass accent hardware', 'Premium fabric upholstery', 'Lacquered glass wardrobes', 'Quartz kitchen countertops'],
    timeline: '14 weeks from design approval to handover',
    description: 'A stunning 3BHK apartment transformed into a luxurious family home with bespoke furniture, custom lighting, and premium finishes throughout.',
  },
  {
    id: '2',
    slug: 'modern-villa-design',
    title: 'Modern Villa Design',
    location: 'Sarjapur Road, Bangalore',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/34538288/pexels-photo-34538288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8082243/pexels-photo-8082243.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8092433/pexels-photo-8092433.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '4,200 sq.ft.',
    duration: '20 weeks',
    budget: '₹55,00,000 - ₹65,00,000',
    clientReq: 'A tech entrepreneur wanted a modern villa with smart home integration, open-plan living, a home theater, and a private study. The design needed to accommodate frequent entertaining.',
    designConcept: 'The design follows a "connected living" philosophy with flowing spaces, floor-to-ceiling windows, and a neutral palette punctuated by bold art pieces. Smart home technology is seamlessly integrated.',
    materials: ['Engineered hardwood flooring', 'Natural stone cladding', 'Custom metalwork railings', 'Acoustic panels for theater', 'Smart glass partitions', 'Imported designer tiles'],
    timeline: '20 weeks including structural modifications',
    description: 'A complete villa interior featuring open-plan living, home theater, gourmet kitchen, and seamless indoor-outdoor flow.',
  },
  {
    id: '3',
    slug: 'minimalist-bedroom-suite',
    title: 'Minimalist Bedroom Suite',
    location: 'Koramangala, Bangalore',
    category: 'Bedroom',
    image: 'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/37436121/pexels-photo-37436121.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/30767888/pexels-photo-30767888.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '450 sq.ft.',
    duration: '6 weeks',
    budget: '₹8,00,000 - ₹10,00,000',
    clientReq: 'A young couple wanted a peaceful, clutter-free bedroom with a walk-in closet, study nook, and ensuite bathroom. They preferred a Japanese-inspired minimalist aesthetic.',
    designConcept: 'Inspired by Japanese wabi-sabi philosophy, the design embraces simplicity, natural materials, and serene color palettes. Hidden storage and clean lines create a calm, uncluttered retreat.',
    materials: ['Light oak wood panels', 'Linen upholstery', 'Matte ceramic tiles', 'Paper-based pendant lights', 'Organic cotton bedding', 'Bamboo blinds'],
    timeline: '6 weeks from concept to completion',
    description: 'A serene bedroom suite with Japanese-inspired minimalism, hidden storage, and a calming neutral palette.',
  },
  {
    id: '4',
    slug: 'premium-modular-kitchen',
    title: 'Premium Modular Kitchen',
    location: 'HSR Layout, Bangalore',
    category: 'Kitchen',
    image: 'https://images.pexels.com/photos/7031211/pexels-photo-7031211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/7031211/pexels-photo-7031211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7018836/pexels-photo-7018836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7148841/pexels-photo-7148841.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '180 sq.ft.',
    duration: '8 weeks',
    budget: '₹12,00,000 - ₹15,00,000',
    clientReq: 'A family of food enthusiasts wanted a professional-grade kitchen with an island, high-end appliances, and ample storage. The kitchen needed to be both functional for serious cooking and beautiful for entertaining.',
    designConcept: 'A chef-inspired kitchen with an L-shaped layout and central island, featuring premium Hettich hardware, quartz countertops, and integrated smart appliances. The design maximizes workflow efficiency.',
    materials: ['Marine plywood with acrylic finish', 'Quartz stone countertop', 'Hettich premium hardware', 'Stainless steel backsplash', 'Under-cabinet LED lighting', 'Soft-close drawer systems'],
    timeline: '8 weeks including appliance installation',
    description: 'A gourmet kitchen with island countertop, premium hardware, and professional-grade layout for cooking enthusiasts.',
  },
  {
    id: '5',
    slug: 'corporate-workspace-design',
    title: 'Office Workspace Design',
    location: 'MG Road, Bangalore',
    category: 'Office',
    image: 'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7046156/pexels-photo-7046156.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7511755/pexels-photo-7511755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '3,500 sq.ft.',
    duration: '12 weeks',
    budget: '₹35,00,000 - ₹42,00,000',
    clientReq: 'A fintech startup wanted an office that reflects innovation while maintaining professionalism. They needed open collaboration zones, private meeting rooms, a pantry, and a recreation area for 50 employees.',
    designConcept: 'The design balances open collaboration with focused work zones using acoustic partitions and biophilic design elements. The brand colors are subtly integrated throughout the space.',
    materials: ['Carpet tile flooring', 'Acoustic ceiling panels', 'Glass partition walls', 'Ergonomic furniture systems', 'Biophilic green walls', 'Custom branded signage'],
    timeline: '12 weeks with phased handover',
    description: 'A modern tech office with collaborative zones, meeting rooms, recreation area, and integrated brand identity.',
  },
  {
    id: '6',
    slug: 'elegant-living-room',
    title: 'Elegant Living Room',
    location: 'Indiranagar, Bangalore',
    category: 'Living Room',
    image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8082243/pexels-photo-8082243.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '600 sq.ft.',
    duration: '8 weeks',
    budget: '₹15,00,000 - ₹18,00,000',
    clientReq: 'An art collector needed a living room that serves as both a comfortable family space and an elegant gallery for their growing art collection. They wanted warm tones with gallery-quality lighting.',
    designConcept: 'The design creates a curated gallery atmosphere with track lighting, neutral walls for art display, and luxurious seating arranged for both intimate conversations and larger gatherings.',
    materials: ['Herringbone oak flooring', 'Custom velvet upholstery', 'Brass track lighting system', 'Hand-loomed area rugs', 'Natural stone coffee table', 'Silk curtain panels'],
    timeline: '8 weeks including custom furniture delivery',
    description: 'A sophisticated living room blending art gallery aesthetics with comfortable family living, featuring custom furniture and gallery lighting.',
  },
  {
    id: '7',
    slug: 'commercial-studio-interior',
    title: 'Commercial Studio Interior',
    location: 'Whitefield, Bangalore',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/7511755/pexels-photo-7511755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/7511755/pexels-photo-7511755.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7046156/pexels-photo-7046156.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '2,800 sq.ft.',
    duration: '10 weeks',
    budget: '₹25,00,000 - ₹30,00,000',
    clientReq: 'A creative agency needed a studio space that inspires creativity and impresses clients. They wanted flexible work areas, a presentation room, and a lounge area.',
    designConcept: 'Industrial chic meets modern functionality. Exposed elements are balanced with refined finishes, creating a space that feels both creative and professional.',
    materials: ['Polished concrete floors', 'Exposed brick walls', 'Industrial pendant lights', 'Modular furniture systems', 'Writable wall surfaces', 'Acoustic fabric panels'],
    timeline: '10 weeks from design to completion',
    description: 'An industrial-chic creative studio with flexible workstations, presentation areas, and inspiring collaborative spaces.',
  },
  {
    id: '8',
    slug: 'scandinavian-home-design',
    title: 'Scandinavian Home Design',
    location: 'JP Nagar, Bangalore',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/7836571/pexels-photo-7836571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/7836571/pexels-photo-7836571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/7836570/pexels-photo-7836570.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/6890394/pexels-photo-6890394.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '1,800 sq.ft.',
    duration: '12 weeks',
    budget: '₹22,00,000 - ₹26,00,000',
    clientReq: 'A young couple returning from Sweden wanted to recreate the Scandinavian living experience in Bangalore. They valued natural light, functional furniture, and a connection to nature.',
    designConcept: 'Pure Scandinavian design with white walls, light wood tones, and pops of muted pastels. The design maximizes natural light and incorporates indoor plants throughout.',
    materials: ['White oak flooring', 'Matte white paint finishes', 'Linen & cotton textiles', 'Plywood furniture pieces', 'Ceramic planters', 'Rattan & cane accents'],
    timeline: '12 weeks with imported furniture',
    description: 'A bright, airy apartment with authentic Scandinavian design—functional, minimalist, and connected to nature.',
  },
  {
    id: '9',
    slug: 'contemporary-dining-space',
    title: 'Contemporary Dining Space',
    location: 'Jayanagar, Bangalore',
    category: 'Living Room',
    image: 'https://images.pexels.com/photos/14598479/pexels-photo-14598479.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    images: [
      'https://images.pexels.com/photos/14598479/pexels-photo-14598479.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8092433/pexels-photo-8092433.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
      'https://images.pexels.com/photos/8092429/pexels-photo-8092429.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    ],
    area: '350 sq.ft.',
    duration: '5 weeks',
    budget: '₹6,00,000 - ₹8,00,000',
    clientReq: 'A family who loves hosting dinner parties wanted a dedicated dining space that feels special and celebratory. They needed seating for 8-10 and a bar counter.',
    designConcept: 'A dramatic dining experience with statement chandelier, rich textures, and a curated bar area. The design creates an intimate, restaurant-quality atmosphere at home.',
    materials: ['Dark walnut dining table', 'Velvet dining chairs', 'Crystal chandelier', 'Mirror accent wall', 'Marble bar counter', 'Gold accent hardware'],
    timeline: '5 weeks from concept to styling',
    description: 'A dramatic dining space with statement lighting, rich textures, and an integrated bar for memorable dinner parties.',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  project: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya & Rahul Sharma',
    role: 'Homeowners, Whitefield',
    content: 'Aurea Interiors transformed our 3BHK apartment into a stunning home that we absolutely love. Their attention to detail is remarkable—from the custom walnut TV unit to the perfectly curated lighting. The team was professional, transparent with pricing, and delivered exactly on time. Our friends can\'t stop complimenting our home!',
    rating: 5,
    project: 'Luxury Apartment Interior',
  },
  {
    id: '2',
    name: 'Vikram Mehta',
    role: 'CEO, TechVista Solutions',
    content: 'We hired Aurea for our new office space, and the result exceeded all expectations. They understood our brand perfectly and created a workspace that our employees love coming to. The collaborative zones and quiet pods are exactly what we needed. Highly recommend for corporate interiors.',
    rating: 5,
    project: 'Office Workspace Design',
  },
  {
    id: '3',
    name: 'Ananya & Deepak Reddy',
    role: 'Homeowners, Koramangala',
    content: 'The modular kitchen Aurea designed for us is both beautiful and incredibly functional. As someone who cooks every day, I appreciate how they optimized the workflow. The soft-close drawers, pull-out organizers, and the gorgeous quartz countertop make cooking a joy. Worth every rupee invested.',
    rating: 5,
    project: 'Premium Modular Kitchen',
  },
  {
    id: '4',
    name: 'Sneha Krishnamurthy',
    role: 'Interior Enthusiast, Indiranagar',
    content: 'I was looking for someone who could understand my vision for a minimalist bedroom, and Aurea delivered beyond my dreams. The Japanese-inspired design is so calming—it genuinely improved my sleep quality. Their material selection is top-notch, and the team was a pleasure to work with.',
    rating: 5,
    project: 'Minimalist Bedroom Suite',
  },
  {
    id: '5',
    name: 'Rajesh & Meera Iyer',
    role: 'Homeowners, JP Nagar',
    content: 'We wanted our home to feel like our apartment in Stockholm, and Aurea nailed it. The Scandinavian design with Indian practicality is perfect. They sourced beautiful furniture and created a bright, airy space that feels like home. The team\'s communication throughout the project was excellent.',
    rating: 5,
    project: 'Scandinavian Home Design',
  },
  {
    id: '6',
    name: 'Dr. Kavitha Rao',
    role: 'Homeowner, Jayanagar',
    content: 'Our living room renovation was the best decision we made. Aurea created a space that works perfectly for both family time and entertaining. The gallery-style lighting for our art collection is stunning, and the custom velvet sofa is incredibly comfortable. True professionals who care about quality.',
    rating: 5,
    project: 'Elegant Living Room',
  },
];

export const whyChooseUs = [
  {
    icon: 'Palette',
    title: 'Personalized Design Approach',
    description: 'Every project begins with understanding your unique lifestyle, preferences, and vision. No cookie-cutter designs.',
  },
  {
    icon: 'Gem',
    title: 'Premium Material Selection',
    description: 'We source the finest materials from trusted suppliers, ensuring durability, beauty, and long-term value.',
  },
  {
    icon: 'IndianRupee',
    title: 'Transparent Pricing',
    description: 'Clear, detailed quotations with no hidden charges. You know exactly where every rupee goes.',
  },
  {
    icon: 'Monitor',
    title: '3D Design Visualization',
    description: 'See your space come to life with photorealistic 3D renders before a single nail is hammered.',
  },
  {
    icon: 'Users',
    title: 'Experienced Interior Team',
    description: 'Our team of 25+ designers and project managers brings over 500 projects of combined experience.',
  },
  {
    icon: 'Clock',
    title: 'On-Time Project Delivery',
    description: 'We respect your time with detailed project timelines and commitment to meeting every deadline.',
  },
  {
    icon: 'Shield',
    title: 'End-to-End Execution',
    description: 'From concept to completion, we handle everything—design, procurement, execution, and quality checks.',
  },
  {
    icon: 'HeartHandshake',
    title: 'After-Project Support',
    description: '1-year warranty on all work with dedicated support for any post-completion requirements.',
  },
];

export const processSteps = [
  {
    step: 1,
    title: 'Consultation',
    description: 'We begin with a detailed discussion about your vision, requirements, budget, and timeline. This helps us understand exactly what you need.',
    icon: 'MessageSquare',
  },
  {
    step: 2,
    title: 'Space Measurement',
    description: 'Our team visits your property for precise measurements, site analysis, and documentation of existing conditions.',
    icon: 'Ruler',
  },
  {
    step: 3,
    title: 'Concept & Moodboard',
    description: 'We create design concepts and curated moodboards that capture the look, feel, colors, and materials for your space.',
    icon: 'Lightbulb',
  },
  {
    step: 4,
    title: '3D Design Preview',
    description: 'See your space in stunning 3D renders. Walk through your future interior before any work begins.',
    icon: 'Monitor',
  },
  {
    step: 5,
    title: 'Material Selection',
    description: 'Choose from our curated selection of premium materials, finishes, and fixtures with our expert guidance.',
    icon: 'Layers',
  },
  {
    step: 6,
    title: 'Execution & Installation',
    description: 'Our skilled craftsmen bring the design to life with meticulous attention to quality and detail.',
    icon: 'Hammer',
  },
  {
    step: 7,
    title: 'Final Handover',
    description: 'A thorough quality inspection followed by final styling and handover of your beautifully designed space.',
    icon: 'CheckCircle',
  },
];

export const faqs = [
  {
    question: 'How much does interior design cost?',
    answer: 'Interior design costs vary based on the scope, area, materials, and complexity of the project. Our residential projects typically start from ₹8,00,000 for a 2BHK apartment. We provide detailed quotations after understanding your requirements during the initial consultation, which is complimentary.',
  },
  {
    question: 'How long does a typical interior project take?',
    answer: 'A standard residential interior project (2-3 BHK) takes 10-16 weeks from design approval to handover. This includes design development (2-3 weeks), material procurement (2-4 weeks), and execution (6-10 weeks). Larger or more complex projects may take longer.',
  },
  {
    question: 'Do you provide 3D designs before starting?',
    answer: 'Absolutely! We provide photorealistic 3D renders of every room so you can visualize exactly how your space will look. This helps in making informed decisions about colors, materials, and layouts before any physical work begins.',
  },
  {
    question: 'Can I customize the design to my preferences?',
    answer: 'Yes, every project is fully customized. We don\'t use templates or pre-made designs. Our process starts with understanding your lifestyle, preferences, and aspirations, and every design element is tailored specifically for you.',
  },
  {
    question: 'What is included in your turnkey solutions?',
    answer: 'Our turnkey solution covers everything: design consultation, space planning, 3D visualization, all civil work, electrical and plumbing, false ceiling, modular furniture, kitchen, wardrobes, painting, lighting, and final styling. You just hand us the keys and we deliver a move-in ready space.',
  },
  {
    question: 'Do you offer EMI or payment plans?',
    answer: 'Yes, we offer flexible payment plans. Typically, we work on a milestone-based payment structure: 30% advance, 30% at material procurement, 30% during execution, and 10% at handover. We also partner with financing institutions for EMI options.',
  },
  {
    question: 'What areas do you serve?',
    answer: 'We primarily serve Bangalore and surrounding areas. However, we also take up premium projects across major cities in India including Mumbai, Delhi, Hyderabad, and Chennai for projects above a certain scale.',
  },
  {
    question: 'Do you offer warranty on your work?',
    answer: 'Yes, we provide a 1-year comprehensive warranty covering all workmanship and installed materials. Additionally, we offer extended warranty options and annual maintenance packages to keep your interiors looking pristine.',
  },
  {
    question: 'Can you work with my existing furniture?',
    answer: 'Absolutely! We can incorporate your existing furniture, family heirlooms, or sentimental pieces into the new design. We can also refurbish or reupholster existing furniture to match the new design scheme.',
  },
  {
    question: 'How do I get started?',
    answer: 'Getting started is easy! Simply book a free consultation through our website or call us. We\'ll schedule a meeting (in-person or virtual) to discuss your project, understand your requirements, and provide an initial design concept and estimate.',
  },
];

export const budgetRanges = [
  '₹3,00,000 - ₹5,00,000',
  '₹5,00,000 - ₹10,00,000',
  '₹10,00,000 - ₹20,00,000',
  '₹20,00,000 - ₹35,00,000',
  '₹35,00,000 - ₹50,00,000',
  '₹50,00,000+',
];

export const projectTypes = [
  'Home Interior Design',
  'Modular Kitchen',
  'Living Room Design',
  'Bedroom Design',
  'Office Interior',
  'Commercial Interior',
  'Renovation & Makeover',
  'Complete Turnkey Project',
  'Furniture & Styling',
  'Space Planning Consultation',
];

export const propertyTypes = [
  '1 BHK Apartment',
  '2 BHK Apartment',
  '3 BHK Apartment',
  '4+ BHK Apartment',
  'Independent House / Villa',
  'Penthouse',
  'Office Space',
  'Commercial / Retail',
  'Restaurant / Hospitality',
  'Other',
];
