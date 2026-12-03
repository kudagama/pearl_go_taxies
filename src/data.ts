export type Vehicle = { id: string; name: string; kind: string; passengers: number; bags: number; image: string; summary: string; features: string[]; popular?: boolean };
export const vehicles: Vehicle[] = [
 {id:'economy', name:'Economy Sedan', kind:'Comfortable & affordable',passengers:3,bags:2,image:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1100&q=85', summary:'The perfect everyday transfer for couples and solo explorers.',features:['Air conditioned','Professional driver','Bottled water']},
 {id:'premium', name:'Premium SUV', kind:'Space meets style',passengers:4,bags:4,image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1100&q=85',summary:'Extra room and comfort for a relaxed, elevated journey.',features:['Air conditioned','Extra luggage space','Premium comfort'],popular:true},
 {id:'van', name:'Family Van', kind:'Travel better together',passengers:8,bags:7,image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1100&q=85',summary:'Spacious travel for families, friends and group adventures.',features:['Air conditioned','Group friendly','Ample luggage space']}
];
export const services = [
 {title:'Airport Transfers',text:'Smooth airport pickups and drop-offs with clear travel arrangements.',icon:'plane'},
 {title:'City & Intercity',text:'Ride comfortably between Sri Lanka’s beautiful towns and cities.',icon:'map'},
 {title:'Day Trips & Tours',text:'Explore hidden gems with your own private driver.',icon:'sun'},
 {title:'Custom Journeys',text:'Your itinerary, your pace. We’ll help plan the right ride.',icon:'route'}
] as const;
export const destinations = [
 {name:'Galle Fort',area:'Southern Coast',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Galle_Fort_Lighthouse.jpg?width=1280',credit:'Rovin Shanila',source:'https://commons.wikimedia.org/wiki/File:Galle_Fort_Lighthouse.jpg'},
 {name:'Ella',area:'Hill Country',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Nine_Arch_Bridge_Ella.jpg?width=1280',credit:'Esh7788',source:'https://commons.wikimedia.org/wiki/File:Nine_Arch_Bridge_Ella.jpg'},
 {name:'Sigiriya',area:'Cultural Triangle',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Sigiriya_Fortress.jpg?width=1280',credit:'LahiruJayathilake',source:'https://commons.wikimedia.org/wiki/File:Sigiriya_Fortress.jpg'}
];
