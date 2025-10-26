
export type Language = 'en' | 'hi';

const translations = {
  en: {
    // Header
    headerTitle: 'Story-Driven Business Idea Generator',
    settings: 'Settings',

    // Language Switcher
    langEn: 'EN',
    langHi: 'HI',

    // Welcome
    welcomeTitle: 'Welcome to the Idea Factory',
    welcomeDescription: 'Generate your next big business idea by combining cutting-edge market trends with timeless wisdom from the world\'s best business books.',
    feature1Title: 'Trend Analysis',
    feature1Description: 'Our AI scans for current market shifts, consumer behaviors, and tech advancements to find your opportunity.',
    feature2Title: 'Proven Principles',
    feature2Description: 'Ideas are grounded in foundational strategies from books like \'$100M Offers\' and \'The Lean Startup\'.',
    feature3Title: 'Compelling Narratives',
    feature3Description: 'Receive your idea as a memorable story, making it easy to understand, pitch, and share.',
    feature4Title: 'Audio Narration',
    feature4Description: 'Listen to a high-quality, AI-generated narration of your business parable on the go.',
    welcomeReady: 'Ready to start? Enter a topic above and click "Generate My Business Idea".',
    
    // Generator Form
    formTabNew: 'New Business Idea',
    formTabImprove: 'Improve My Business',
    formLabelNew: 'Enter an industry, trend, or book... (optional)',
    formPlaceholderNew: 'e.g., sustainable fashion, AI in education, The 4-Hour Workweek',
    formButtonNew: 'Generate New Business Idea',
    formLabelImprove: 'Describe your business and its challenges...',
    formPlaceholderImprove: 'e.g., \'I run a local coffee shop and foot traffic is low\', \'My online store has high cart abandonment rates\'',
    formButtonImprove: 'Generate Improvement Strategy',
    deepAnalysis: 'Deep Analysis',
    locationLabel: 'Location (Optional)',
    locationPlaceholder: 'e.g., San Francisco, or click icon for current location',
    inspirationLabel: 'Inspiration Link (Optional)',
    inspirationPlaceholder: 'e.g., YouTube video, blog post link',
    gettingLocation: 'Getting Location...',
    locationError: 'Location Error',
    useMyLocation: 'Use My Location',
    generating: 'Generating...',

    // Loader
    loaderGenerating: 'Analyzing trends and synthesizing your business strategy...',
    loaderNarrating: 'Generating high-fidelity audio narration...',
    loaderRefining: 'Refining your idea with new insights...',

    // Result Card
    insightTitleNew: 'Market Insight',
    insightTitleImprove: 'Problem Analysis',
    corePrincipleTitle: 'Core Principle',
    storyTitleNew: 'The Story',
    storyTitleImprove: 'Implementation Story',
    sourcesTitle: 'Sources',
    downloadIdea: 'Download Idea',
    downloadAudio: 'Download Audio',
    refineTitle: 'Refine This Idea',
    refinePlaceholder: 'Enter a new idea to modify, continue, or improve the story...',
    refineButton: 'Regenerate with My Idea',
    refining: 'Refining...',

    // Settings Modal
    settingsTitle: 'Settings',
    apiKeyLabel: 'Gemini API Key',
    apiKeyPlaceholder: 'Enter your API key',
    apiKeyDescription: 'Your key is stored locally in your browser and never sent to our servers.',
    saveKeyButton: 'Save Key',
    removeKeyButton: 'Remove Key',

    // Errors
    apiKeyError: 'API Key is not set. Please add it in the settings.',
    unknownError: 'An unknown error occurred.',

  },
  hi: {
    // Header
    headerTitle: 'Kahani-Adharit Business Idea Generator',
    settings: 'Settings',

    // Language Switcher
    langEn: 'EN',
    langHi: 'HI',

    // Welcome
    welcomeTitle: 'Idea Factory Mein Aapka Swagat Hai',
    welcomeDescription: 'Market ke naye trends aur duniya ki behtareen business kitabon ke gyan ko milakar apna agla bada business idea banayein.',
    feature1Title: 'Trend Analysis',
    feature1Description: 'Hamara AI naye market shifts, customer behavior, aur tech advancements ko scan karke aapke liye opportunity dhundhta hai.',
    feature2Title: 'Siddhant Jo Kaam Karte Hain',
    feature2Description: '\'$100M Offers\' aur \'The Lean Startup\' jaisi kitabon ke anubhavi strategies par adharit ideas.',
    feature3Title: 'Aakarshak Kahaniyan',
    feature3Description: 'Apna idea ek yaadgar kahani ke roop mein prapt karein, jise samajhna, pitch karna aur share karna aasan ho.',
    feature4Title: 'Audio Kahani',
    feature4Description: 'Apne business ki kahani ko ek high-quality AI-generated audio narration mein sunein, kahin bhi, kabhi bhi.',
    welcomeReady: 'Shuru karne ke liye taiyar hain? Upar ek vishay darj karein aur "Naya Business Idea Banayein" par click karein.',
  
    // Generator Form
    formTabNew: 'Naya Business Idea',
    formTabImprove: 'Mera Business Sudharein',
    formLabelNew: 'Ek industry, trend, ya kitab ka naam likhein... (vaikalpik)',
    formPlaceholderNew: 'Jaise, sustainable fashion, AI in education, The 4-Hour Workweek',
    formButtonNew: 'Naya Business Idea Banayein',
    formLabelImprove: 'Apne business aur uski samasyaon ke baare mein batayein...',
    formPlaceholderImprove: 'Jaise, \'Main ek local coffee shop chalata hoon aur grahak kam hain\', \'Mere online store par log cart mein saaman daal kar chhod dete hain\'',
    formButtonImprove: 'Sudhar Ke Liye Strategy Banayein',
    deepAnalysis: 'Gehra Analysis',
    locationLabel: 'Sthan (Vaikalpik)',
    locationPlaceholder: 'Jaise, San Francisco, ya vartaman sthan ke liye icon par click karein',
    inspirationLabel: 'Prerna Link (Vaikalpik)',
    inspirationPlaceholder: 'Jaise, YouTube video, blog post link',
    gettingLocation: 'Location Le Rahe Hain...',
    locationError: 'Location Error',
    useMyLocation: 'Meri Location Istemal Karein',
    generating: 'Banaya Ja Raha Hai...',

    // Loader
    loaderGenerating: 'Trends ka vishleshan kiya ja raha hai aur aapki business strategy banayi ja rahi hai...',
    loaderNarrating: 'Aapke liye behtareen audio narration banayi ja rahi hai...',
    loaderRefining: 'Naye sujhavon ke saath aapka idea behtar banaya ja raha hai...',
    
    // Result Card
    insightTitleNew: 'Market Ki Samajh',
    insightTitleImprove: 'Samasya Ka Vishleshan',
    corePrincipleTitle: 'Mool Siddhant',
    storyTitleNew: 'Kahani',
    storyTitleImprove: 'Kriyanvayan Ki Kahani',
    sourcesTitle: 'Srot',
    downloadIdea: 'Idea Download Karein',
    downloadAudio: 'Audio Download Karein',
    refineTitle: 'Is Idea Ko Sudharein',
    refinePlaceholder: 'Kahani ko badalne, aage badhane ya behtar banane ke liye naya idea darj karein...',
    refineButton: 'Mere Idea Ke Saath Dobara Banayein',
    refining: 'Sudhara Ja Raha Hai...',

    // Settings Modal
    settingsTitle: 'Settings',
    apiKeyLabel: 'Gemini API Key',
    apiKeyPlaceholder: 'Apna API key yahan darj karein',
    apiKeyDescription: 'Aapki key aapke browser mein sthaniy roop se save ki jati hai aur hamare server par kabhi nahi bheji jati.',
    saveKeyButton: 'Key Save Karein',
    removeKeyButton: 'Key Hatayein',

    // Errors
    apiKeyError: 'API Key set nahi hai. Kripya settings mein jakar key add karein.',
    unknownError: 'Ek anjaan truti hui.',
  },
};

export const t = (lang: Language, key: keyof typeof translations.en): string => {
  return translations[lang][key] || translations.en[key];
};
