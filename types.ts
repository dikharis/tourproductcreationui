export enum ProductLanguage {
  English = 'English',
  Spanish = 'Spanish',
  French = 'French',
  German = 'German',
  Italian = 'Italian',
  Portuguese = 'Portuguese',
  Dutch = 'Dutch',
  Chinese = 'Chinese'
}

export enum ProductCategory {
  EntryTicket = 'Entry ticket',
  Tour = 'Tour',
  CityCard = 'City card',
  HopOnHopOff = 'Hop-on hop-off ticket',
  TransportExperience = 'Transport experience',
  RentalExperience = 'Rental experience',
  Other = 'Other'
}

export enum TicketStatus {
  Included = 'Paid entry: ticket included',
  NotIncluded = 'Paid entry: ticket not included',
  Free = 'Free entry: no ticket required',
  Exterior = 'No entry: exterior visit only',
  Distance = 'No entry: seen from a distance'
}

export enum GuideType {
  SelfGuided = 'Self-Guided',
  TourGuide = 'Tour guide',
  Host = 'Host or greeter',
  Instructor = 'Instructor',
  Driver = 'Driver'
}

export enum TransportType {
  Bike = 'Bike', eBike = 'Electric bike', Car = 'Car', Van = 'Van', 
  Bus = 'Bus / coach', Boat = 'Sightseeing cruise', Walking = 'On foot',
  Train = 'Train', Segway = 'Segway', Yacht = 'Yacht', Kayak = 'Kayak'
}

export interface LocationItem {
  id: string;
  name: string;
  ticketStatus: TicketStatus | null;
}

export interface ProductFormData {
  language: ProductLanguage | null;
  category: ProductCategory | null;
  aiContent: string;
  title: string;
  referenceCode: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string;
  locations: LocationItem[];
  // Details
  keywords: string[];
  inclusions: string;
  exclusions: string;
  guideType: GuideType | null;
  isFoodIncluded: boolean;
  foodDietaryOptions: string[];
  isTransportIncluded: boolean;
  transportTypes: string[];
  isInterCityTravel: boolean | null;
  notSuitableFor: string[];
  notAllowed: string[];
  petPolicy: string;
  mandatoryItems: string[];
  knowBeforeYouGo: string;
  emergencyContact: string;
  voucherInfo: string;
  photos: string[];
  
  // Step 14: Options
  optionReferenceCode: string;
  maxGroupSize: number;
  optionLanguages: string[];
  isPrivateActivity: boolean;
  skipLine: boolean;
  isWheelchairAccessible: boolean;
  durationType: 'Duration' | 'Validity';
  
  meetingPointType: 'StartPoint' | 'Pickup';
  pickupType: 'AnyAddress' | 'List';
  pickupAreas: string[];
  pickupDescription: string;
  dropOffType: 'Same' | 'Different' | 'None';
  
  hasConnectivity: boolean;
  
  availabilityType: 'TimeSlots' | 'OpeningHours';
  pricingType: 'PerPerson' | 'PerGroup';
  schedules: any[]; // Simplified for prototype
  
  cutOffTime: number; // Hours
  enableLastMinute: boolean;
  perSlotCutOff: boolean;
}

export interface CategoryDetails {
  id: ProductCategory;
  title: string;
  description: string;
  iconName: string;
}

export const CATEGORIES: CategoryDetails[] = [
  {
    id: ProductCategory.EntryTicket,
    title: 'Entry ticket',
    description: 'Entry to an attraction, landmark, theme park, show, or event',
    iconName: 'Ticket'
  },
  {
    id: ProductCategory.Tour,
    title: 'Tour',
    description: 'Guided walking tours of a city or attraction, day trips, multi-day trips, city cruises, etc.',
    iconName: 'MapPin'
  },
  {
    id: ProductCategory.CityCard,
    title: 'City card',
    description: 'A pass for multiple attractions and/or transport within a city',
    iconName: 'CreditCard'
  },
  {
    id: ProductCategory.HopOnHopOff,
    title: 'Hop-on hop-off ticket',
    description: 'Entry to a hop-on hop-off bus or boat',
    iconName: 'Bus'
  },
  {
    id: ProductCategory.TransportExperience,
    title: 'Transport experience',
    description: 'Memorable ways to travel, e.g. scenic train, ferry, or cable car. Standard vehicle transfers will not be accepted.',
    iconName: 'Train'
  },
  {
    id: ProductCategory.RentalExperience,
    title: 'Rental experience',
    description: 'Like traditional costumes, or renting a bicycle or vintage car. Standard vehicle rentals will not be accepted.',
    iconName: 'Bike'
  },
  {
    id: ProductCategory.Other,
    title: 'Other',
    description: 'Like a cooking class, creative workshop, or two attractions sold together. Travel products like e-SIMs or luggage services are not accepted.',
    iconName: 'MoreHorizontal'
  }
];