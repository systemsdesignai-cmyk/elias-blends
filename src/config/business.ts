export interface BusinessConfig {
  brandName: string;
  barberName: string;
  slogan: string;
  sloganFirstPart: string;
  sloganSecondPart: string;
  heroSupportingCopy: string;
  location: {
    city: string;
    state: string;
    stateAbbr: string;
    country: string;
    displayShort: string;
    displayFull: string;
  };
  contact: {
    instagramHandle: string;
    instagramDmUrl: string;
    instagramProfileUrl: string;
    whatsappNumber: string;
    whatsappDisplay: string;
  };
  bookingPolicy: {
    confirmationDisclaimer: string;
    hoursNote: string;
  };
}

export const businessConfig: BusinessConfig = {
  brandName: 'ELIAS BLENDS',
  barberName: 'Elias',
  slogan: 'Blend In. Stand Out.',
  sloganFirstPart: 'BLEND IN.',
  sloganSecondPart: 'STAND OUT.',
  heroSupportingCopy: 'Fresh cuts. Clean blends. Your next look starts here.',
  location: {
    city: 'Wheaton',
    state: 'Maryland',
    stateAbbr: 'MD',
    country: 'USA',
    displayShort: 'Wheaton, MD',
    displayFull: 'Wheaton, Maryland',
  },
  contact: {
    instagramHandle: '@elias_blends',
    instagramDmUrl: 'https://ig.me/m/elias_blends',
    instagramProfileUrl: 'https://www.instagram.com/elias_blends/',
    whatsappNumber: '13017689660',
    whatsappDisplay: '+1 (301) 768-9660',
  },
  bookingPolicy: {
    confirmationDisclaimer:
      'Opening WhatsApp or Instagram does not automatically confirm an appointment. Elias personally reviews every message and confirms your exact slot and house-call details directly.',
    hoursNote: 'All times are confirmed directly by Elias via WhatsApp or Instagram DM.',
  },
};
