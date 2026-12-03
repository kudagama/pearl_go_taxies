export type Vehicle = { id: string; name: string; kind: string; passengers: number; bags: number; image: string; summary: string; features: string[]; minimumFare: number; perKm: number; popular?: boolean };
export const vehicles: Vehicle[] = [
 {id:'economy', name:'Economy Sedan', kind:'Comfortable & affordable',passengers:3,bags:2,image:'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1100&q=85', summary:'The perfect everyday transfer for couples and solo explorers.',features:['Air conditioned','Professional driver','Bottled water'],minimumFare:3500,perKm:165},
 {id:'premium', name:'Premium SUV', kind:'Space meets style',passengers:4,bags:4,image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1100&q=85',summary:'Extra room and comfort for a relaxed, elevated journey.',features:['Air conditioned','Extra luggage space','Premium comfort'],minimumFare:6500,perKm:245,popular:true},
 {id:'van', name:'Family Van', kind:'Travel better together',passengers:8,bags:7,image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1100&q=85',summary:'Spacious travel for families, friends and group adventures.',features:['Air conditioned','Group friendly','Ample luggage space'],minimumFare:8500,perKm:300}
];
export const services = [
 {title:'Airport Transfers',text:'Smooth airport pickups and drop-offs with clear travel arrangements.',icon:'plane'},
 {title:'City & Intercity',text:'Ride comfortably between Sri Lanka’s beautiful towns and cities.',icon:'map'},
 {title:'Day Trips & Tours',text:'Explore hidden gems with your own private driver.',icon:'sun'},
 {title:'Custom Journeys',text:'Your itinerary, your pace. We’ll help plan the right ride.',icon:'route'}
] as const;
export const destinations = [
 {name:'Galle Fort',area:'Southern Coast',image:'https://images.unsplash.com/photo-1586613835341-99ce6ab8d7c0?auto=format&fit=crop&w=1000&q=85'},
 {name:'Ella',area:'Hill Country',image:'https://images.unsplash.com/photo-1578005342416-9a89a982ac71?auto=format&fit=crop&w=1000&q=85'},
 {name:'Sigiriya',area:'Cultural Triangle',image:'https://images.unsplash.com/photo-1588416936097-41850ab3d86d?auto=format&fit=crop&w=1000&q=85'}
];
export const formatLkr = (n: number) => `LKR ${n.toLocaleString('en-LK')}`;
