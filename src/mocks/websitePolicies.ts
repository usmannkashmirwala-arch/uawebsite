export interface PolicyLink {
  label: string;
  href: string;
}

export interface Policy {
  id: string;
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: PolicyLink[];
}

export interface PolicyGroup {
  num: string;
  title: string;
  policies: Policy[];
}

const WHATSAPP: PolicyLink = { label: "WhatsApp: +92 333 0937869", href: "https://wa.me/923330937869" };
const EMAIL: PolicyLink = { label: "Email: hello@uatravelsandtours.com", href: "mailto:hello@uatravelsandtours.com" };
const INQUIRY_FORM: PolicyLink = { label: "Online inquiry form", href: "https://tally.so/r/9qZjB4" };

export const policyGroups: PolicyGroup[] = [
  {
    num: "1",
    title: "Product Information",
    policies: [
      {
        id: "product-description",
        num: "1.1",
        title: "Product Name & Description",
        paragraphs: [
          "UA Travels & Tours provides travel services, including domestic and international flight bookings, hotel reservations, customised holiday packages, group and global tours, travel insurance, and visa assistance.",
          "Before you book, we share the relevant details of your service, such as destination, itinerary, duration, inclusions, and exclusions, so you can make an informed decision.",
        ],
      },
      {
        id: "pricing",
        num: "1.2",
        title: "Product/Services Price (Inclusive of Taxes)",
        paragraphs: [
          "Prices are shown in the applicable transaction currency and include applicable taxes and mandatory charges wherever applicable.",
          "Any additional charges, such as airline fees, airport taxes, or service charges, are disclosed to you before final confirmation of your booking and payment.",
        ],
      },
      {
        id: "availability",
        num: "1.3",
        title: "Stock Availability",
        paragraphs: [
          "All travel services are subject to availability at the time of booking. Flight seats, hotel rooms, and tour packages are confirmed only once the relevant airline, hotel, or service provider confirms them.",
          "Availability and prices shown on this website may change without prior notice.",
        ],
      },
      {
        id: "shipping",
        num: "1.4",
        title: "Shipping Information (Estimated Time & Cost)",
        paragraphs: [
          "Our services are delivered digitally, so physical shipping is generally not required.",
          "Once your booking is confirmed, you receive your booking confirmation, e-tickets, hotel vouchers, itinerary, and other travel documents by email or WhatsApp. We will tell you the delivery timeline and any document delivery charges, if applicable.",
        ],
      },
      {
        id: "returns",
        num: "1.5",
        title: "Return/Exchange Details",
        paragraphs: [
          "Bookings are subject to the cancellation, refund, and amendment policies of the respective airlines, hotels, tour operators, and other service providers. You can request a change or cancellation by contacting our support team.",
          "Refunds, exchanges, and modifications are processed under the applicable service provider's rules. Cancellation fees, amendment charges, and service fees may apply.",
        ],
      },
      {
        id: "currency",
        num: "1.6",
        title: "Transaction Currency",
        paragraphs: [
          "Prices and transactions are in Pakistani Rupees (PKR), unless another currency is specifically mentioned.",
          "For international travel services, foreign currency prices may be converted into PKR at the applicable exchange rate at the time of booking. Any applicable conversion charges will be communicated to you.",
        ],
      },
      {
        id: "export-restrictions",
        num: "1.7",
        title: "Export Restrictions, if any",
        paragraphs: [
          "Our services are subject to international travel regulations, immigration laws, visa requirements, airline restrictions, and government travel advisories.",
          "You are responsible for holding a valid passport, visas, permits, and other required travel documents. Some destinations have entry restrictions, so please verify the requirements before confirming your booking.",
        ],
      },
    ],
  },
  {
    num: "2",
    title: "Business Information",
    policies: [
      {
        id: "company-name",
        num: "2.1",
        title: "Company Name",
        paragraphs: [
          "All travel bookings, reservations, and related services on this website are provided under our official business name, UA Travels and Tours, in accordance with applicable laws and regulations.",
        ],
      },
      {
        id: "contact-information",
        num: "2.2",
        title: "Contact Information",
        paragraphs: [
          "Contact our support team for booking assistance, travel inquiries, complaints, cancellations, and other service-related matters. We aim to respond as promptly as possible.",
        ],
        links: [WHATSAPP, EMAIL, INQUIRY_FORM],
      },
      {
        id: "physical-address",
        num: "2.3",
        title: "Physical Address",
        paragraphs: [
          "Our office address is: Office No 4, Plot 9C, 34th Commercial Street, Tauheed Commercial Area, Phase 5, DHA, Karachi, Pakistan.",
          "You can contact us or visit our office during business hours for travel inquiries, booking assistance, and customer support.",
        ],
      },
      {
        id: "social-media",
        num: "2.4",
        title: "Social Media Links",
        paragraphs: [
          "Follow our official accounts for travel updates, promotional offers, holiday packages, and important announcements. Please communicate with us only through the accounts listed on this website.",
        ],
        links: [
          { label: "Facebook", href: "https://facebook.com/profile.php?id=100077260250631&mibextid=wwXIfr" },
          { label: "Instagram", href: "https://instagram.com/uatravelsandtours" },
        ],
      },
      {
        id: "payment-methods",
        num: "2.5",
        title: "Payment Methods",
        paragraphs: ["We currently accept the following payment methods:"],
        bullets: [
          "Debit and credit cards, including our mobile card machine service in Karachi",
          "Bank transfers",
          "Bank cheques",
        ],
      },
    ],
  },
  {
    num: "3",
    title: "Customer Support",
    policies: [
      {
        id: "help-faq",
        num: "3.1",
        title: "Help / FAQ",
        paragraphs: [
          "Answers to common questions are available in the FAQ sections of our Customised Packages and Global Tours pages. Our support team can also help you with:",
        ],
        bullets: [
          "Flight booking procedures",
          "Hotel reservations",
          "Domestic and international tour packages",
          "Visa assistance services",
          "Booking confirmation and e-ticket details",
          "Cancellation and refund procedures",
          "Travel documentation requirements",
          "Payment methods and transaction issues",
        ],
      },
      {
        id: "contact-form",
        num: "3.2",
        title: "Contact Form",
        paragraphs: [
          "You can use our online form to send inquiries, booking requests, complaints, and feedback. Please include your contact details and your booking reference, if you have one.",
          "Our support team reviews each request and replies using the contact information you provide. Information you submit is handled in accordance with our Security & Privacy Policy below.",
        ],
        links: [INQUIRY_FORM],
      },
    ],
  },
  {
    num: "4",
    title: "Legal Compliance",
    policies: [
      {
        id: "terms-and-conditions",
        num: "4.1",
        title: "Terms & Conditions",
        paragraphs: [
          "By accessing this website or booking a travel service with us, you agree to these terms and conditions.",
          "All bookings are subject to availability and to the terms of the respective airlines, hotels, tour operators, and service providers. You are responsible for providing accurate personal information and valid travel documentation.",
          "UA Travels & Tours acts as a booking and facilitation service provider where applicable. Certain travel services are delivered by third-party airlines, hotels, and tour operators.",
          "We reserve the right to update our services, prices, and website policies in accordance with applicable laws and service provider requirements.",
        ],
      },
      {
        id: "refund-policy",
        num: "4.2",
        title: "Refund / Return / Cancellation & Delivery Policy",
        paragraphs: [
          "All cancellation, modification, and refund requests must be submitted through our official support channels. Where a package page states its own payment or refund terms, those terms apply to that package.",
        ],
        bullets: [
          "Cancellation: Flight, hotel, and tour package cancellations are subject to the rules of the relevant service provider.",
          "Refunds: Eligible refunds are processed according to the applicable airline, hotel, or tour operator policy. Cancellation fees, penalties, or service charges may be deducted.",
          "Modifications: Date changes, passenger name corrections, itinerary changes, and other amendments are subject to availability and the service provider's rules.",
          "Delivery: After payment and booking confirmation, e-tickets, hotel vouchers, and travel documents are sent by email or another agreed channel. Timelines may vary depending on the service provider and payment settlement.",
        ],
        links: [WHATSAPP, EMAIL],
      },
      {
        id: "privacy-policy",
        num: "4.3",
        title: "Security & Privacy Policy",
        paragraphs: [
          "We are committed to protecting your personal and payment-related information against unauthorised access, misuse, alteration, or disclosure.",
          "This website does not collect or store your debit or credit card details.",
          "We collect information such as names, contact details, passport information, and booking details only when it is required for travel reservations and related services.",
          "We do not sell your information or disclose it to unauthorised third parties. We may share it with airlines, hotels, payment processors, visa service providers, and other relevant providers only when necessary to deliver the services you request or to comply with legal obligations.",
        ],
      },
    ],
  },
];
