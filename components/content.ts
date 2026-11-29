export interface Phone {
  label: string
  href: string
}

export interface Address {
  line1: string
  line2: string
  landmark: string
}

export interface Business {
  nameBn: string
  nameEn: string
  tradeEn: string
  address: Address
  phones: Phone[]
  email: string
  maps: string
}

export interface NavItem {
  label: string
  href: string
}

export interface ServiceItem {
  name: string
  desc: string
}

export interface ServiceGroup {
  id: string
  title: string
  titleBn: string
  items: ServiceItem[]
}

export interface SiteStatement {
  text: string
}

export const business: Business = {
  nameBn: 'মেঘনা এন্টারপ্রাইজ',
  nameEn: 'Meghna Enterprise',
  tradeEn: 'Glass & Aluminium Works',
  address: {
    line1: 'Ga-2/1, Shahjadpur',
    line2: 'Gulshan, Dhaka 1212',
    landmark: 'On the north side of Subasto Nazar Valley.',
  },
  phones: [
    { label: '01911 360991', href: 'tel:+8801911360991' },
    { label: '01911 449705', href: 'tel:+8801911449705' },
  ],
  email: 'meghna.enterprise2000@gmail.com',
  maps: 'https://share.google/JzMNusjKUWnApgmkW',
}

export const nav: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Visit', href: '#visit' },
]

export const groups: ServiceGroup[] = [
  {
    id: 'glass',
    title: 'Glass',
    titleBn: 'কাচ',
    items: [
      {
        name: 'Glass doors and partitions',
        desc: 'Swing, sliding and frameless, for shops, offices and flats.',
      },
      {
        name: 'Glass railings and mirrors',
        desc: 'Stair and balcony rails, wall and wardrobe mirrors.',
      },
      {
        name: 'Decorative glass',
        desc: 'Frosted, etched, tinted and back-painted panels.',
      },
      {
        name: 'Glass supply',
        desc: 'Domestic and imported sheet, wholesale and retail.',
      },
    ],
  },
  {
    id: 'aluminium',
    title: 'Aluminium',
    titleBn: 'অ্যালুমিনিয়াম',
    items: [
      {
        name: 'Aluminium windows',
        desc: 'Sliding, casement and fixed, with glass or louvres.',
      },
      {
        name: 'Aluminium doors',
        desc: 'Sliding, folding and swing, for homes and shops.',
      },
      {
        name: 'Aluminium shopfronts',
        desc: 'Framed fronts and entrances, measured and fitted.',
      },
      {
        name: 'Aluminium railings',
        desc: 'Stair, balcony and landing rails.',
      },
    ],
  },
]

export const statement: SiteStatement = {
  text: 'Glass by the sheet or the lot. Thai aluminium, cut and assembled to the opening. Doors, partitions and decoration, *fitted* by the team that made them.',
}

export const quoteOptions: string[] = [
  'Aluminium windows',
  'Aluminium doors',
  'Aluminium shopfronts',
  'Aluminium railings',
  'Glass doors and partitions',
  'Glass railings and mirrors',
  'Decorative glass',
  'Glass supply',
  'Something else',
]
