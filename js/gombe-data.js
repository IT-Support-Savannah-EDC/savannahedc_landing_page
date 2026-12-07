/**
 * Savannah Electricity Distribution Company (Savannah EDC)
 * Central Gombe State Cadastral, Feeder, Tariff Band & Payment Partner Dataset
 * A Subsidiary of Jos Electricity Distribution Plc (JED)
 */

const TARIFF_BANDS = [
    {
        band: "A",
        label: "Band A",
        minHoursLabel: "Min 20 Hrs",
        minHoursDetail: "20 – 24 hrs/day",
        rates: {
            NMD: 209.50,
            MD1: 209.50,
            MD2: 209.50
        },
        unit: "₦/kWh",
        badgeBg: "bg-[#5DB922]/15 text-[#3d8512] dark:text-[#5DB922] border-[#5DB922]/30",
        accentBorder: "border-t-4 border-t-[#5DB922]"
    },
    {
        band: "B",
        label: "Band B",
        minHoursLabel: "Min 16 Hrs",
        minHoursDetail: "16 – 20 hrs/day",
        rates: {
            NMD: 63.26,
            MD1: 68.02,
            MD2: 71.97
        },
        unit: "₦/kWh",
        badgeBg: "bg-[#004DC2]/15 text-[#004DC2] dark:text-blue-400 border-[#004DC2]/30",
        accentBorder: "border-t-4 border-t-[#004DC2]"
    },
    {
        band: "C",
        label: "Band C",
        minHoursLabel: "Min 12 Hrs",
        minHoursDetail: "12 – 16 hrs/day",
        rates: {
            NMD: 52.83,
            MD1: 58.01,
            MD2: 59.45
        },
        unit: "₦/kWh",
        badgeBg: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
        accentBorder: "border-t-4 border-t-sky-500"
    },
    {
        band: "D",
        label: "Band D",
        minHoursLabel: "Min 8 Hrs",
        minHoursDetail: "8 – 12 hrs/day",
        rates: {
            NMD: 40.12,
            MD1: 54.24,
            MD2: 54.24
        },
        unit: "₦/kWh",
        badgeBg: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
        accentBorder: "border-t-4 border-t-amber-500"
    }
];

const GOMBE_OFFICES = [
    {
        id: "OFF-SAVANNAH-EDC-HQ",
        lga: "Gombe",
        name: "Savannah EDC HQ",
        address: "Adjacent to Ministry of Works, Bauchi Road, Gombe Town, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM | Sun: Closed",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Adjacent+to+Ministry+of+Works+Bauchi+Road+Gombe+Town+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-GOMBE-BUSINESS-UNIT",
        lga: "Gombe",
        name: "Gombe Business Unit",
        address: "Near Bima Loadge Gombe Town, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Near+Bima+Loadge+Gombe+Town+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-SHONGO-INJECTION-SUBSTATION",
        lga: "Gombe",
        name: "Shongo Injection Substation",
        address: "Mile 3 Kano Bypass Road Gombe Town, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mile+3+Kano+Bypass+Road+Gombe+Town+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-TASHAN-DUKKU-INJECTION-SUBSTATION",
        lga: "Gombe",
        name: "Tashan Dukku Injection Substation",
        address: "Tashan Dukku opp Musaba Hospital Gombe Town, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tashan+Dukku+opp+Musaba+Hospital+Gombe+Town+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-TUDUN-WADA-FEEDER-OFFICE",
        lga: "Gombe",
        name: "Tudun Wada Feeder Office",
        address: "Shehu Abubakar Road, Idi Road Gombe Town, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shehu+Abubakar+Road+Idi+Road+Gombe+Town+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-RIYEL-FEEDER-OFFICE",
        lga: "Gombe",
        name: "Riyel Feeder Office",
        address: "Hammadu Keffi, Byepass Road Gombe Town, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hammadu+Keffi+Byepass+Road+Gombe+Town+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-RIYEL-INJECTION-SUBSTATION",
        lga: "Gombe",
        name: "Riyel Injection Substation",
        address: "Byepass New Aqsat School, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Byepass+New+Aqsat+School+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-DOMA-A-FEEDER-OFFICE",
        lga: "Gombe",
        name: "Doma A Feeder Office",
        address: "GCGA, Biu Road, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=GCGA+Biu+Road+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-BCGA-FEEDER-OFFICE",
        lga: "Gombe",
        name: "BCGA Feeder Office",
        address: "Opposite Quarter Guard, Biu Road Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Opposite+Quarter+Guard+Biu+Road+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-BILLIRI-OFFICE",
        lga: "Billiri",
        name: "Billiri Office",
        address: "Near Unity Bank Yola Road, Billiri, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Near+Unity+Bank+Yola+Road+Billiri+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-KUMO-INJECTION-SUBSTATION",
        lga: "Akko",
        name: "Kumo Injection Substation",
        address: "Tashan Magarya Qaurters, Yola Road, Kumo, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tashan+Magarya+Qaurters+Yola+Road+Kumo+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-KASHERE-OFFICE",
        lga: "Akko",
        name: "Kashere Office",
        address: "Opp. FUK Gate 2, Along Billiri Road Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Opp+FUK+Gate+2+Along+Billiri+Road+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-KALTUNGO-OFFICE",
        lga: "Kaltungo",
        name: "Kaltungo Office",
        address: "Adjacent Joel Hotel Yola Road Kaltungo, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Adjacent+Joel+Hotel+Yola+Road+Kaltungo+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-DUKKU-OFFICE",
        lga: "Dukku",
        name: "Dukku Office",
        address: "Tudun Wada Quarters, Dukku, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tudun+Wada+Quarters+Dukku+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-DARAZO-OFFICE",
        lga: "Dukku",
        name: "Darazo Office",
        address: "Near First Bank, Darazo, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Near+First+Bank+Darazo+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-BAJOGA-OFFICE",
        lga: "Funakaye",
        name: "Bajoga Office",
        address: "Unguwan Bamalum, Opp. Bajoga Main Market, Funakaye, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Unguwan+Bamalum+Opp+Bajoga+Main+Market+Funakaye+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-MALAM-INNA-OFFICE",
        lga: "Gombe",
        name: "Malam Inna Office",
        address: "Opp. Gombe State University, Gombe, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Opp+Gombe+State+University+Gombe+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-MALAM-SIDI-OFFICE",
        lga: "Kwami",
        name: "Malam Sidi Office",
        address: "Opp. Central Primary School, Malam Sidi, Market Road, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Opp+Central+Primary+School+Malam+Sidi+Market+Road+Gombe+State+Nigeria",
        lat: null,
        lng: null
    },
    {
        id: "OFF-ASHAKA-OFFICE",
        lga: "Funakaye",
        name: "Ashaka Office",
        address: "Near Ashaka Cement, Ashaka, Gombe State, Nigeria.",
        phone: "+234 913 077 8714",
        whatsapp: "https://wa.me/2349160277148",
        hours: "Mon – Sat: 7:00 AM – 7:00 PM",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Near+Ashaka+Cement+Ashaka+Gombe+State+Nigeria",
        lat: null,
        lng: null
    }
];

const PAYMENT_PARTNERS = [
    {
        id: "buypower",
        name: "BuyPower.ng",
        tagline: "Instant 20-Digit STS Token & Postpaid Receipts",
        badge: "Most Popular",
        url: "https://buypower.ng/",
        supports: ["Prepaid", "Postpaid"],
        instructions: "Select 'Jos / Savannah EDC (JED)', paste your copied meter/account number, and pay via card, bank transfer, or USSD."
    },
    {
        id: "opay",
        name: "OPay Web & App",
        tagline: "Zero-Delay Mobile Wallet & Bank Transfer Vending",
        badge: "Fast Checkout",
        url: "https://www.opayweb.com/",
        supports: ["Prepaid", "Postpaid"],
        instructions: "Open Electricity Bills in OPay, select Jos/Savannah Electricity, paste your meter number, and confirm."
    },
    {
        id: "palmpay",
        name: "PalmPay App & Web",
        tagline: "Instant Cashback & Seamless Utility Bill Settlement",
        badge: "Mobile App",
        url: "https://www.palmpay.com/",
        supports: ["Prepaid", "Postpaid"],
        instructions: "Go to Utilities → Electricity on PalmPay, choose Jos/Savannah EDC, paste your meter/account number, and complete payment."
    },
    {
        id: "bank-ussd",
        name: "Nigerian Bank Apps & USSD",
        tagline: "GTBank (*737#), Access (*901#), Zenith (*966#), FirstBank (*894#), UBA (*919#)",
        badge: "Direct Bank",
        url: "#ussd-guide",
        isUssd: true,
        supports: ["Prepaid", "Postpaid"],
        instructions: "Open your Nigerian Bank App → Pay Bills → Utilities → Jos/Savannah Electricity Distribution, then paste your copied meter/account number."
    }
];

window.SEDC_DATA = {
    TARIFF_BANDS,
    GOMBE_OFFICES,
    PAYMENT_PARTNERS
};