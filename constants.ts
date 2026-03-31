import { Home, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import ram from "../ram.jpg"
import palacia from "../palaciaa.jpg"
import niraml from "../nirmals.jpg"

export const COMPANY_NAME = "Sai Housing";
export const RERA_ID = "P99000049212";

export const CONTACT_INFO = {
  address: "Saphale West Vada Pav Naka, Near Vinay Garden, Village Makne, Saphale, Palghar, Maharashtra – 401102",
  email: "saihousingmarketing1001@gmail.com",
  phone: "+91 8080401604",
  whatsapp: "918080401604",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.649842603884!2d72.8256!3d19.5756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDM0JzMyLjIiTiA3MsKwNDknMzIuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
};

export const SOCIAL_LINKS = [
  { name: 'WhatsApp', icon: Phone, url: `https://wa.me/${CONTACT_INFO.whatsapp}` },
  { name: 'Instagram', icon: Instagram, url: '#' },
  { name: 'Facebook', icon: Facebook, url: '#' },
];

export const LOCATIONS = [
  "Saphale West",
  "Saphale East",
  "Palghar",
  "Tembhode",
  "Virar"
];