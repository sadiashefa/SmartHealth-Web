// Demo doctors data
export const demoAvailableDoctors = [
  {
    id: 1,
    name: "Dr. Md. Imran Hossain",
    sector: "Orthodontist",
    experience: 8,
    patients: '1.08K',
    image: "/images/doc1.webp",
    degrees: `BDS (DU), PhD (Dental Surgery) France, MSS (Clinical) DU, MPH (USA),
PGT (Orthodontic), PGT (OMS) BSMMU, Research Fellow & Surgeon (STRC Project, Smile Train, USA),
Advanced Implantology (Thailand), Invisalign (Thailand & India),
Advanced Training in Fixed Orthodontic Braces, Implantology & Laser Dentistry (India)`,
    email: "doc1@gmail.com",
    password: "password1",
    rating: 4.8,
    consultationFee: "$80",
    availability: "Mon-Fri 9AM-5PM",
    specializations: ["Orthodontics", "Dental Implants", "Laser Dentistry"]
  },
  {
    id: 2,
    name: "Prof. Dr. B.A.K Azad",
    sector: "OMS",
    experience: 5,
    patients: '2.7K',
    image: "/images/doc2.jpeg",
    degrees: "BDS, DDS, MCPS, MDS (London), FICP (America)",
    email: "doc2@gmail.com",
    password: "password2",
    rating: 4.9,
    consultationFee: "$100",
    availability: "Mon-Wed 10AM-4PM",
    specializations: ["Oral Surgery", "Maxillofacial Surgery"]
  },
  {
    id: 3,
    name: "Dr. Proshenjit Sarker",
    sector: "OMS, Endodontist",
    experience: 5,
    patients: '2.7K',
    image: "/images/doc3.webp",
    degrees: `BDS (Dhaka Dental College), PGT (Oral & Maxillofacial Surgery), PGT (Conservative & Endodontics),
PGT (Prosthodontics), Specialized Training on Dental Implant (DGME),
Specialized Training on Aesthetic Dentistry (DGHS), Training On Cross Infection (DGHS)`,
    email: "doc3@gmail.com",
    password: "password3",
    rating: 4.7,
    consultationFee: "$75",
    availability: "Tue-Sat 8AM-6PM",
    specializations: ["Endodontics", "Aesthetic Dentistry", "Prosthodontics"]
  },
  {
    id: 4,
    name: "Dr. Roksana Begum",
    sector: "Pedodontist, DPH",
    experience: 5,
    patients: '2.7K',
    image: "/images/doc4.png",
    degrees: "BDS (DDC), PGT (MOHKSA)",
    email: "doc4@gmail.com",
    password: "password4",
    rating: 4.6,
    consultationFee: "$60",
    availability: "Mon-Fri 2PM-8PM",
    specializations: ["Pediatric Dentistry", "Public Health"]
  },
  {
    id: 5,
    name: "Dr. Farzana Anar",
    sector: "Periodontist, Orthodontist",
    experience: 5,
    patients: '2.7K',
    image: "/images/doc5.jpg",
    degrees: "BDS, FCPS, Conservative Dentistry & Endodontics Specialist",
    email: "doc5@gmail.com",
    password: "password5",
    rating: 4.8,
    consultationFee: "$85",
    availability: "Mon-Thu 9AM-3PM",
    specializations: ["Periodontics", "Conservative Dentistry", "Endodontics"]
  }
];

// Helper function to get doctor by ID
export const getDoctorById = (id) => {
  return demoAvailableDoctors.find(doctor => doctor.id === parseInt(id));
};