/**
 * mantras.js – THE SINGLE SOURCE OF TRUTH
 * =========================================
 * To add a new mantra, copy one object below and fill in the fields.
 * The app will automatically render the nav pill, section, counter, and info cards.
 *
 * FIELD REFERENCE
 * ───────────────
 * id          : unique string, used as HTML id and localStorage key (no spaces)
 * number      : display order number (string)
 * deity       : English name of deity shown in hero
 * nameTE      : Telugu name / mantra title shown below deity name
 * badge       : Short badge label (Sanskrit/Telugu category label)
 * theme       : CSS class prefix for colors (shiva | rama | vishnu | ganesha | hanuman | devi | …)
 *               Add new theme vars in styles.css if using a brand-new color
 * image       : path to image file (relative to index.html)
 * navIcon     : emoji shown in the nav pill
 * navLabel    : two-line label in the nav pill (use \n for line break)
 * mantraTE    : Telugu mantra text. Use \n for new lines, \n\n for verse breaks
 * mantraEN    : English mantra text. Same line-break rules.
 * largeText   : set true for short single-line mantras (uses bigger font)
 * targets     : array of chant count options e.g. [11, 21, 108, 1008]
 * defaultTarget: which target is pre-selected
 * bestTime    : array of Telugu strings for "Best time to chant"
 * countBadges : array of {value, style} where style is '' | 'highlight' | 'special'
 * benefitsTE  : array of Telugu benefit strings
 * benefitsEN  : array of English benefit strings
 * tips        : array of Telugu tip strings
 */

export const MANTRAS = [
  // ─── 1. Lord Shiva – Maha Mrityunjaya ───
  {
    id:            'shiva1',
    number:        '1',
    deity:         'Lord Shiva',
    nameTE:        'మహా మృత్యుంజయ మంత్రం',
    badge:         'మహాదేవ • Mahadeva',
    theme:         'shiva',
    image:         'assets/images/shiva.png',
    navIcon:       '🔱',
    navLabel:      'Maha\nMrityunjaya',
    mantraTE:      'ఓం త్ర్యంబకం యజామహే\nసుగంధిం పుష్టివర్ధనం ।\nఉర్వారుకమివ బంధనాన్\nమృత్యోర్ముక్షీయ మామృతాత్ ॥',
    mantraEN:      'Om Tryambakam Yajamahe\nSugandhim Pushtivardhanam\nUrvarukamiva Bandhanan\nMrityor Mukshiya Maamritat',
    largeText:     false,
    targets:       [11, 21, 108, 1008],
    defaultTarget: 108,
    bestTime: [
      'బ్రహ్మ ముహూర్తం (సూర్యోదయానికి ముందు)',
      'ఉదయం స్నానం తరువాత',
      'సాయంత్రం సూర్యాస్తమయం తరువాత',
      'సోమవారం & ప్రదోష కాలం',
    ],
    countBadges: [
      { value: 11,   style: '' },
      { value: 21,   style: 'highlight' },
      { value: 108,  style: 'highlight' },
      { value: 1008, style: 'special' },
    ],
    benefitsTE: [
      'ఆరోగ్య రక్షణ',
      'భయాలు తగ్గుతాయి',
      'మానసిక ప్రశాంతత',
      'ఆధ్యాత్మిక ఎదుగుదల',
      'కర్మ విముక్తి సాధన',
    ],
    benefitsEN: [
      'Promotes healing',
      'Removes fear & anxiety',
      'Inner peace',
      'Spiritual growth',
      'Freedom from attachment',
    ],
    tips: [
      'రుద్రాక్ష మాలతో జపిస్తే మంచిది',
      'శివలింగం ముందు జపించడం శ్రేష్ఠం',
      'సోమవారం పాలు/నీటితో అభిషేకం చేయవచ్చు',
    ],
  },

  // ─── 2. Lord Shiva – Om Namah Shivaya ───
  {
    id:            'shiva2',
    number:        '2',
    deity:         'Lord Shiva',
    nameTE:        'ఓం నమః శివాయ',
    badge:         'పంచాక్షర మంత్రం',
    theme:         'shiva',
    image:         'assets/images/shiva.png',
    navIcon:       '🔱',
    navLabel:      'Om Namah\nShivaya',
    mantraTE:      'ఓం నమః శివాయ',
    mantraEN:      'Om Namah Shivaya',
    largeText:     true,
    targets:       [21, 51, 108],
    defaultTarget: 108,
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం',
      'సాయంత్రం',
      'సోమవారం',
    ],
    countBadges: [
      { value: 21,  style: '' },
      { value: 51,  style: '' },
      { value: 108, style: 'highlight' },
    ],
    benefitsTE: [
      'మనశ్శాంతి',
      'కోపం తగ్గుతుంది',
      'పాపక్షయం',
      'ఆత్మశుద్ధి',
      'ధ్యానంలో ఏకాగ్రత',
    ],
    benefitsEN: [
      'Inner peace',
      'Reduces anger',
      'Purifies the mind',
      'Improves meditation',
      'Devotion to Shiva',
    ],
    tips: [
      'నెమ్మదిగా, భావంతో జపించండి',
      '"ఓం" శబ్దాన్ని స్పష్టంగా ఉచ్చరించండి',
    ],
  },

  // ─── 3. Lord Rama ───
  {
    id:            'rama',
    number:        '3',
    deity:         'Lord Rama',
    nameTE:        'శ్రీ రామ జయ రామ జయ జయ రామ',
    badge:         'రామ నామ మంత్రం',
    theme:         'rama',
    image:         'assets/images/rama.png',
    navIcon:       '🏹',
    navLabel:      'Sri\nRama',
    mantraTE:      'శ్రీ రామ జయ రామ జయ జయ రామ',
    mantraEN:      'Sri Rama Jaya Rama Jaya Jaya Rama',
    largeText:     false,
    targets:       [21, 108],
    defaultTarget: 108,
    bestTime: [
      'ఉదయం',
      'సాయంత్రం',
      'శ్రీరామ నవమి',
      'ఏకాదశి రోజులు',
    ],
    countBadges: [
      { value: 21,  style: '' },
      { value: 108, style: 'highlight' },
    ],
    benefitsTE: [
      'మనస్సు పవిత్రమవుతుంది',
      'ధర్మబుద్ధి పెరుగుతుంది',
      'భక్తి పెరుగుతుంది',
      'కుటుంబంలో శాంతి',
    ],
    benefitsEN: [
      'Purifies the heart',
      'Righteous living',
      'Deepens devotion',
      'Peace to mind and home',
    ],
    tips: [
      'శ్రీరాముని చిత్రాన్ని చూసుకుంటూ జపిస్తే ఏకాగ్రత పెరుగుతుంది',
      '"రామ" నామస్మరణను రోజంతా కూడా చేయవచ్చు',
    ],
  },

  // ─── 4. Lord Vishnu / Krishna ───
  {
    id:            'vishnu',
    number:        '4',
    deity:         'Lord Vishnu / Krishna',
    nameTE:        'ఓం నమో భగవతే వాసుదేవాయ',
    badge:         'ద్వాదశాక్షర మంత్రం',
    theme:         'vishnu',
    image:         'assets/images/krishna.png',
    navIcon:       '🪷',
    navLabel:      'Krishna/\nVishnu',
    mantraTE:      'ఓం నమో భగవతే వాసుదేవాయ',
    mantraEN:      'Om Namo Bhagavate Vasudevaya',
    largeText:     false,
    targets:       [108],
    defaultTarget: 108,
    bestTime: [
      'ఉదయం',
      'ఏకాదశి',
      'గురువారం',
    ],
    countBadges: [
      { value: 108, style: 'highlight' },
    ],
    benefitsTE: [
      'మనస్సు శుద్ధి',
      'భక్తి పెరుగుతుంది',
      'దైవ శరణాగతి',
      'మోక్ష మార్గంలో పురోగతి',
    ],
    benefitsEN: [
      'Purifies the mind',
      'Deepens devotion',
      'Surrender to God',
      'Progress toward liberation',
    ],
    tips: [
      'విష్ణు లేదా కృష్ణుని ధ్యానిస్తూ జపించడం మంచిది',
      'తులసి మాలతో జపించడం వైష్ణవ సంప్రదాయంలో శుభప్రదం',
    ],
  },

  // ─── 5. Lord Ganesha ───
  {
    id:            'ganesha',
    number:        '5',
    deity:         'Lord Ganesha',
    nameTE:        'ఓం గం గణపతయే నమః',
    badge:         'విఘ్నేశ్వర మంత్రం',
    theme:         'ganesha',
    image:         'assets/images/ganesha.png',
    navIcon:       '🐘',
    navLabel:      'Lord\nGanesha',
    mantraTE:      'ఓం గం గణపతయే నమః',
    mantraEN:      'Om Gam Ganapataye Namah',
    largeText:     false,
    targets:       [21, 108],
    defaultTarget: 21,
    bestTime: [
      'కొత్త పని ప్రారంభించే ముందు',
      'ఉదయం',
      'చవితి రోజులు',
    ],
    countBadges: [
      { value: 21,  style: 'highlight' },
      { value: 108, style: '' },
    ],
    benefitsTE: [
      'విఘ్నాలు తొలగుతాయి',
      'చదువులో విజయం',
      'ఉద్యోగంలో పురోగతి',
      'ఆత్మవిశ్వాసం పెరుగుతుంది',
    ],
    benefitsEN: [
      'Removes obstacles',
      'Success in studies',
      'Career progress',
      'Increases confidence',
    ],
    tips: [
      'ఏ శుభకార్యానికి ముందు ఈ మంత్రాన్ని జపించడం మంచి సంప్రదాయం',
    ],
  },

  // ─── 6. Lord Hanuman ───
  {
    id:            'hanuman',
    number:        '6',
    deity:         'Lord Hanuman',
    nameTE:        'ఓం హనుమతే నమః',
    badge:         'హనుమాన్ మంత్రం',
    theme:         'hanuman',
    image:         'assets/images/hanuman.png',
    navIcon:       '🌟',
    navLabel:      'Lord\nHanuman',
    mantraTE:      'ఓం హనుమతే నమః',
    mantraEN:      'Om Hanumate Namah',
    largeText:     false,
    targets:       [108],
    defaultTarget: 108,
    bestTime: [
      'మంగళవారం',
      'శనివారం',
      'ఉదయం లేదా సాయంత్రం',
    ],
    countBadges: [
      { value: 108, style: 'highlight' },
    ],
    benefitsTE: [
      'ధైర్యం',
      'భయ నివారణ',
      'నెగటివ్ ఆలోచనలు తగ్గుతాయి',
      'ఏకాగ్రత పెరుగుతుంది',
    ],
    benefitsEN: [
      'Gives courage',
      'Removes fear',
      'Protects from negativity',
      'Improves focus',
    ],
    tips: [
      'హనుమాన్ చాలీసాతో కలిపి జపిస్తే మరింత భక్తి భావం కలుగుతుంది',
    ],
  },

  // ─── 7. Goddess Gayatri – Gayatri Mantra ───
  {
    id:            'gayatri',
    number:        '7',
    deity:         'Goddess Gayatri (Savitri)',
    nameTE:        'గాయత్రీ మంత్రం',
    badge:         'వేదమాత • Vedamata',
    theme:         'gayatri',
    image:         'assets/images/gayatri.png',
    navIcon:       '🌞',
    navLabel:      'Gayatri\nMantra',
    mantraTE:      'ఓం భూర్భువః స్వః\nతత్ సవితుర్వరేణ్యం\nభర్గో దేవస్య ధీమహి\nధియో యో నః ప్రచోదయాత్॥',
    mantraEN:      'Om Bhur Bhuvah Swaha\nTat Savitur Varenyam\nBhargo Devasya Dheemahi\nDhiyo Yo Nah Prachodayat',
    largeText:     false,
    targets:       [9, 21, 27, 54, 108],
    defaultTarget: 108,
    bestTime: [
      '🌅 ఉదయం – సూర్యోదయం సమయంలో (అత్యుత్తమం)',
      '☀️ మధ్యాహ్నం – సూర్యుడు నడినెత్తిన ఉన్న సమయంలో',
      '🌇 సాయంత్రం – సూర్యాస్తమయానికి ముందు',
      'ఆదివారం సూర్యుడికి అర్ఘ్యం ఇస్తూ జపించడం శుభప్రదం',
    ],
    countBadges: [
      { value: 9,   style: '' },
      { value: 21,  style: '' },
      { value: 27,  style: '' },
      { value: 54,  style: '' },
      { value: 108, style: 'highlight' },
    ],
    benefitsTE: [
      'బుద్ధి మరియు వివేకాన్ని పెంపొందిస్తుంది',
      'జ్ఞాపకశక్తి, ఏకాగ్రత మెరుగుపడతాయి',
      'విద్యార్థులకు ఎంతో ఉపయోగకరం',
      'మనస్సును పవిత్రం చేస్తుంది',
      'చెడు ఆలోచనలను తగ్గిస్తుంది',
      'ఆధ్యాత్మిక చైతన్యాన్ని పెంపొందిస్తుంది',
      'వేదాలలో అత్యంత పవిత్రమైన మంత్రాలలో ఒకటి',
    ],
    benefitsEN: [
      'Enhances wisdom and intelligence',
      'Improves memory and concentration',
      'Beneficial for students and learners',
      'Purifies the mind and thoughts',
      'Reduces negative thinking',
      'Promotes spiritual awareness',
      'Revered as one of the holiest Vedic mantras',
    ],
    tips: [
      'తూర్పు దిశగా ముఖం పెట్టుకుని కూర్చోవడం మంచిది',
      'సూర్యోదయం సమయంలో జపించడం అత్యంత శుభప్రదం',
      'మంత్రాన్ని స్పష్టంగా, నెమ్మదిగా ఉచ్చరించండి',
      'జపానికి ముందు 2–3 నిమిషాలు ప్రశాంతంగా ధ్యానం చేయండి',
      'గాయత్రీ మంత్రం జ్ఞానం, వివేకం, ఆత్మజ్ఞానం కోసం చేసే ప్రార్థన',
    ],
  },

  // ─── 8. Lord Hanuman – Hanuman Gayatri Mantra ───
  {
    id:            'hanuman-gayatri',
    number:        '8',
    deity:         'Lord Hanuman',
    nameTE:        'హనుమాన్ గాయత్రీ మంత్రం',
    badge:         'హనుమాన్ గాయత్రీ',
    theme:         'hanuman',
    image:         'assets/images/hanuman.png',
    navIcon:       '🐒',
    navLabel:      'Hanuman\nGayatri',
    mantraTE:      'ఓం ఆంజనేయాయ విద్మహే\nవాయుపుత్రాయ ధీమహి\nతన్నో హనుమాన్ ప్రచోదయాత్॥',
    mantraEN:      'Om Anjaneyaya Vidmahe\nVayuputraya Dheemahi\nTanno Hanuman Prachodayat',
    largeText:     false,
    targets:       [11, 21, 108],
    defaultTarget: 108,
    bestTime: [
      '🌄 బ్రహ్మ ముహూర్తం (ఉదయం)',
      '🌅 సూర్యోదయం తరువాత',
      '🌆 సాయంత్రం సూర్యాస్తమయం తరువాత',
      '🗓️ మంగళవారం మరియు శనివారం – అత్యంత శుభప్రదం',
      '🎉 హనుమజ్జయంతి రోజున – విశేష ఫలప్రదం',
    ],
    countBadges: [
      { value: 11,  style: '' },
      { value: 21,  style: '' },
      { value: 108, style: 'highlight' },
    ],
    benefitsTE: [
      'మనోబలాన్ని పెంచుతుంది',
      'బుద్ధిబలాన్ని అభివృద్ధి చేస్తుంది',
      'శారీరక బలాన్ని ప్రసాదిస్తుంది',
      'ప్రాణశక్తిని పెంపొందిస్తుంది',
      'భయం మరియు నెగటివ్ ఆలోచనలను తగ్గిస్తుంది',
      'ధైర్యం, వీరత్వం మరియు వివేకాన్ని పెంపొందిస్తుంది',
      'హనుమంతుని అనుగ్రహం లభిస్తుంది',
    ],
    benefitsEN: [
      'Increases mental strength',
      'Enhances wisdom and clarity',
      'Improves physical vitality',
      'Boosts life energy (prana)',
      'Reduces fear and negative thoughts',
      'Develops courage, valor, and discrimination',
      'Invokes the blessings of Lord Hanuman',
    ],
    tips: [
      'మంగళవారం లేదా శనివారం తులసి మాలను సమర్పించడం శుభప్రదం',
      'తులసీ ఆకులతో అర్చన చేయడం భక్తి సంప్రదాయంలో విశేషమైనది',
      'వడమాల సమర్పించడం హనుమంతునికి ప్రీతికరమైన సేవగా భావిస్తారు',
      'హనుమాన్ చాలీసా లేదా సుందరకాండతో కలిపి జపిస్తే భక్తి మరింత గాఢమవుతుంది',
      'జపం చేసేటప్పుడు శ్రీరాముని మరియు హనుమంతుని ధ్యానించడం శ్రేష్ఠం',
    ],
  },

  // ─── 9. Lord Ganesha – Shuklambaradharam ───
  {
    id:            'ganesha-shuklambaradharam',
    number:        '9',
    deity:         'Lord Ganesha',
    nameTE:        'శుక్లాంబరధరం విష్ణుం',
    badge:         'గణేశ శ్లోకం',
    theme:         'ganesha',
    image:         'assets/images/ganesha.png',
    navIcon:       '🐘',
    navLabel:      'Shuklambar-\nadharam',
    mantraTE:      'శుక్లాంబరధరం విష్ణుం\nశశివర్ణం చతుర్భుజం\nప్రసన్న వదనం ధ్యాయేత్\nసర్వ విఘ్నోపశాంతయే॥',
    mantraEN:      'Shuklambaradharam Vishnum\nShashivarnam Chaturbhujam\nPrasanna Vadanam Dhyayet\nSarva Vighnopashantaye',
    largeText:     false,
    targets:       [1, 3, 11, 21],
    defaultTarget: 11,
    bestTime: [
      'ఉదయం స్నానం అనంతరం',
      'ఏ పని ప్రారంభించే ముందు',
      'పరీక్షలు, ఇంటర్వ్యూలు లేదా ప్రయాణానికి ముందు',
    ],
    countBadges: [
      { value: 1,   style: '' },
      { value: 3,   style: '' },
      { value: 11,  style: 'highlight' },
      { value: 21,  style: '' },
    ],
    benefitsTE: [
      'విఘ్నాలు తొలగుతాయని భక్తులు విశ్వసిస్తారు.',
      'మనస్సు ప్రశాంతంగా ఉంటుంది.',
      'ఏకాగ్రత పెరుగుతుంది.',
      'శుభకార్యాలకు మంగళప్రదమైన ప్రారంభం కలుగుతుంది.',
    ],
    benefitsEN: [
      'Traditionally chanted to seek the removal of obstacles.',
      'Brings mental calmness.',
      'Improves concentration.',
      'Invokes auspiciousness before beginning any task.',
    ],
    tips: [
      'ఈ మూడు శ్లోకాలను కలిపి ప్రతిరోజూ ఉదయం పఠించడం మంచి సంప్రదాయం.',
      'గణపతికి దుర్వా గడ్డి (గరిక), మోదకం, కొబ్బరికాయ సమర్పించడం శుభప్రదంగా భావిస్తారు.',
    ],
  },

  // ─── 10. Lord Ganesha – Agajanana Padmarkam ───
  {
    id:            'ganesha-agajanana',
    number:        '10',
    deity:         'Lord Ganesha',
    nameTE:        'అగజానన పద్మార్కం',
    badge:         'గణేశ శ్లోకం',
    theme:         'ganesha',
    image:         'assets/images/ganesha.png',
    navIcon:       '🐘',
    navLabel:      'Agajanana\nPadmarkam',
    mantraTE:      'అగజానన పద్మార్కం\nగజాననమహర్నిశం\nఅనేకదంతం భక్తానాం\nఏకదంతముపాస్మహే॥',
    mantraEN:      'Agajanana Padmarkam\nGajananam Aharnisham\nAneka Dantam Bhaktanam\nEkadantam Upasmahe',
    largeText:     false,
    targets:       [11, 21],
    defaultTarget: 11,
    bestTime: [
      'ఉదయం',
      'వినాయక చవితి',
      'కొత్త కార్యం ప్రారంభించే ముందు',
    ],
    countBadges: [
      { value: 11, style: 'highlight' },
      { value: 21, style: '' },
    ],
    benefitsTE: [
      'గణపతి అనుగ్రహం లభిస్తుంది.',
      'భక్తి మరియు వినయం పెరుగుతాయి.',
      'పనులు సాఫీగా సాగేందుకు దైవ ఆశీర్వాదం కోరే ప్రార్థన.',
      'మానసిక ప్రశాంతత కలుగుతుంది.',
    ],
    benefitsEN: [
      'Invokes the blessings of Lord Ganesha.',
      'Encourages devotion and humility.',
      'Seeks divine support for smooth completion of tasks.',
      'Promotes inner peace.',
    ],
    tips: [
      'బుధవారం మరియు వినాయక చవితి రోజుల్లో ప్రత్యేకంగా పఠించడం భక్తి సంప్రదాయంలో ప్రాచుర్యం పొందింది.',
    ],
  },

  // ─── 11. Lord Ganesha – Vakratunda Mahakaya ───
  {
    id:            'ganesha-vakratunda',
    number:        '11',
    deity:         'Lord Ganesha',
    nameTE:        'శ్రీ వక్రతుండ మహాకాయ',
    badge:         'గణేశ శ్లోకం',
    theme:         'ganesha',
    image:         'assets/images/ganesha.png',
    navIcon:       '🐘',
    navLabel:      'Vakratunda\nMahakaya',
    mantraTE:      'శ్రీ వక్రతుండ మహాకాయ\nకోటి సూర్య సమప్రభ\nనిర్విఘ్నం కురు మే దేవ\nసర్వ కార్యేషు సర్వదా॥',
    mantraEN:      'Vakratunda Mahakaya\nKoti Surya Samaprabha\nNirvighnam Kuru Me Deva\nSarva Karyeshu Sarvada',
    largeText:     false,
    targets:       [3, 11, 21],
    defaultTarget: 11,
    bestTime: [
      'ఉదయం',
      'ఆఫీస్, వ్యాపారం, చదువు లేదా ప్రయాణం ప్రారంభించే ముందు',
      'ప్రతి శుభకార్యానికి ముందు',
    ],
    countBadges: [
      { value: 3,  style: '' },
      { value: 11, style: 'highlight' },
      { value: 21, style: '' },
    ],
    benefitsTE: [
      'కార్యసిద్ధికి ప్రార్థన.',
      'విఘ్నాలు తొలగుతాయని భక్తులు విశ్వసిస్తారు.',
      'ఆత్మవిశ్వాసం పెరుగుతుంది.',
      'కొత్త కార్యక్రమాలకు మంగళప్రదమైన ప్రారంభం కలుగుతుంది.',
      'గణపతి ఆశీర్వాదం లభిస్తుంది.',
    ],
    benefitsEN: [
      'A prayer for the successful completion of endeavors.',
      'Traditionally recited to seek the removal of obstacles.',
      'Increases confidence.',
      'Brings auspiciousness to new beginnings.',
      'Invokes Lord Ganesha\'s blessings.',
    ],
    tips: [
      'కొత్త పని, వ్యాపారం, పరీక్ష, ఇంటర్వ్యూ, ప్రయాణం లేదా శుభకార్యం ప్రారంభించే ముందు జపించవచ్చు.',
      'ముఖ్యమైన పనికి ముందు ఒక్కసారి కూడా పఠించవచ్చు.',
    ],
  },

  // ═══════════════════════════════════════════════════════════════
  // ADD NEW MANTRAS BELOW THIS LINE — copy one block above and fill
  // ═══════════════════════════════════════════════════════════════

  {
    id:            'vishnu-shantakaram',
    theme:         'vishnu',
    number:        'మంత్రం - 12',
    deity:         'Lord Vishnu',
    nameTE:        'శాంతాకారం భుజగశయనం',
    navLabel:      'శాంతాకారం\nShantakaram',
    navIcon:       '🪷',
    image:         'assets/images/vishnu.png',
    badge:         'Supreme Peace',
    mantraTE:      'శాంతాకారం భుజగశయనం పద్మనాభం సురేశం\nవిశ్వాధారం గగనసదృశం మేఘవర్ణం శుభాంగం\nలక్ష్మీకాంతం కమలనయనం యోగిహృద్ద్యానగమ్యం\nవందే విష్ణుం భవభయహరం సర్వలోకైకనాథం॥',
    mantraEN:      'Shantakaram Bhujagashayanam Padmanabham Suresham\nVishvadharam Gagana Sadrisham Megha Varnam Shubhangam\nLakshmi Kantam Kamala Nayanam Yogi Hriddhyana Gamyam\nVande Vishnum Bhava Bhaya Haram Sarva Lokaika Natham',
    largeText:     false,
    defaultTarget: 11,
    targets:       [1, 3, 11, 21],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం పూజ అనంతరం',
      'సాయంత్రం',
      'ఏకాదశి, వైకుంఠ ఏకాదశి, గురువారం రోజుల్లో'
    ],
    countBadges: [
      { value: 11, style: 'count-low' },
      { value: 21, style: 'count-mid' }
    ],
    benefitsTE: [
      'మనస్సుకు ప్రశాంతత కలుగుతుంది',
      'ఒత్తిడి, ఆందోళన తగ్గుతాయి',
      'శ్రీ మహావిష్ణువు అనుగ్రహం లభిస్తుంది',
      'భక్తి మరియు ఆధ్యాత్మిక చింతన పెరుగుతుంది',
      'కుటుంబంలో శాంతి, సౌఖ్యం కోసం ప్రార్థనగా పఠిస్తారు',
      'ధ్యానంలో ఏకాగ్రత పెరుగుతుంది',
      'భవభయం (జనన–మరణ చక్రం పట్ల భయం) నుండి విముక్తి కోసం ప్రార్థన'
    ],
    benefitsEN: [
      'Brings inner peace and mental calmness',
      'Helps reduce stress and anxiety',
      'Invokes the blessings of Lord Vishnu',
      'Deepens devotion and spiritual awareness',
      'Traditionally recited for peace, harmony, and protection',
      'Improves focus during meditation',
      'Prays for freedom from the fear of worldly existence'
    ],
    tips: [
      'శ్రీమహావిష్ణువు లేదా శ్రీమన్నారాయణుని చిత్రపటం ముందు జపిస్తే భక్తి మరింత పెరుగుతుంది',
      'తులసి దళాలను సమర్పించి జపించడం వైష్ణవ సంప్రదాయంలో శుభప్రదంగా భావిస్తారు',
      'ఈ శ్లోకాన్ని "ఓం నమో నారాయణాయ" లేదా "ఓం నమో భగవతే వాసుదేవాయ" మంత్రంతో కలిపి జపించవచ్చు',
      'ఏకాదశి రోజున ఈ శ్లోకాన్ని పఠించడం ప్రత్యేకమైన భక్తి ఆచారంగా భావించబడుతుంది'
    ],
  },
  {
    id:            'krishna-vasudeva',
    theme:         'vishnu',
    number:        'మంత్రం - 13',
    deity:         'Lord Krishna',
    nameTE:        'వసుదేవసుతం దేవం',
    navLabel:      'వసుదేవసుతం\nVasudeva Sutam',
    navIcon:       '🪷',
    image:         'assets/images/krishna-vasudeva.png',
    badge:         'Dhyana Shloka',
    mantraTE:      'వసుదేవసుతం దేవం కంసచాణూరమర్దనం ।\nదేవకీ పరమానందం కృష్ణం వందే జగద్గురుం ॥',
    mantraEN:      'Vasudeva Sutam Devam Kamsa Chanura Mardanam\nDevaki Paramanandam Krishnam Vande Jagadgurum',
    largeText:     true,
    defaultTarget: 11,
    targets:       [1, 3, 11, 21],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం పూజ అనంతరం',
      'సాయంత్రం',
      'బుధవారం, గురువారం, శ్రీకృష్ణ జన్మాష్టమి, ఏకాదశి రోజుల్లో'
    ],
    countBadges: [
      { value: 11, style: 'count-low' },
      { value: 21, style: 'count-mid' }
    ],
    benefitsTE: [
      'శ్రీకృష్ణుని అనుగ్రహం లభిస్తుంది',
      'మనస్సుకు ప్రశాంతత కలుగుతుంది',
      'భక్తి మరియు దైవానురాగం పెరుగుతాయి',
      'జ్ఞానం, వివేకం అభివృద్ధి చెందుతాయి',
      'ధర్మబుద్ధి మరియు మంచి నిర్ణయాలు తీసుకునే శక్తి పెరుగుతుంది',
      'కుటుంబంలో శాంతి, ఆనందం కోసం భక్తులు ఈ శ్లోకాన్ని పఠిస్తారు'
    ],
    benefitsEN: [
      'Invokes the blessings of Lord Krishna',
      'Brings peace and serenity to the mind',
      'Deepens devotion and love for God',
      'Enhances wisdom and discernment',
      'Encourages righteous thinking and better decision-making',
      'Traditionally recited for peace and spiritual growth'
    ],
    tips: [
      'శ్రీకృష్ణుని చిత్రపటం లేదా విగ్రహం ముందు జపించడం మంచిది',
      'తులసి దళాలు సమర్పించి జపించడం వైష్ణవ సంప్రదాయంలో విశేషమైనది',
      'ఈ శ్లోకం అనంతరం "ఓం నమో భగవతే వాసుదేవాయ" లేదా హరే కృష్ణ మహామంత్రం జపించవచ్చు',
      'గీతా పారాయణం ముందు ఈ శ్లోకాన్ని పఠించడం కూడా ఆనవాయితీ'
    ],
  },
  {
    id:            'rama-rameti',
    theme:         'rama',
    number:        'మంత్రం - 14',
    deity:         'Lord Rama',
    nameTE:        'శ్రీ రామ రామ రామేతి',
    navLabel:      'శ్రీ రామ రామ\nSri Rama Rama',
    navIcon:       '🏹',
    image:         'assets/images/rama-rameti.png',
    badge:         'Rama Nama',
    mantraTE:      'శ్రీ రామ రామ రామేతి రమే రామే మనోరమే ।\nసహస్రనామ తత్తుల్యం రామ నామ వరాననే ॥',
    mantraEN:      'Sri Rama Rama Rameti Rame Rame Manorame\nSahasra Nama Tattulyam Rama Nama Varanane',
    largeText:     true,
    defaultTarget: 11,
    targets:       [11, 21, 54, 108],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం స్నానం అనంతరం',
      'సాయంత్రం',
      'శ్రీరామ నవమి, ఏకాదశి, గురువారం, ఆదివారం రోజుల్లో'
    ],
    countBadges: [
      { value: 11, style: 'count-low' },
      { value: 108, style: 'count-high' }
    ],
    benefitsTE: [
      'మనస్సుకు ప్రశాంతత కలుగుతుంది',
      'శ్రీరామునిపై భక్తి పెరుగుతుంది',
      'ధర్మబుద్ధి మరియు సద్గుణాలు అభివృద్ధి చెందుతాయి',
      'నెగటివ్ ఆలోచనలు తగ్గుతాయి',
      'ఆత్మవిశ్వాసం మరియు సహనం పెరుగుతాయి',
      'ఈ ఒక్క శ్లోకాన్ని జపించడం విష్ణు సహస్రనామ పారాయణ ఫలంతో సమానమైన మహిమను కలిగి ఉంది'
    ],
    benefitsEN: [
      'Brings peace and serenity to the mind',
      'Deepens devotion to Lord Rama',
      'Cultivates righteousness and noble qualities',
      'Helps reduce negative thoughts',
      'Increases patience and inner strength',
      'Chanting this verse with devotion is equivalent in merit to reciting the thousand names of Vishnu'
    ],
    tips: [
      'శ్రీరాముని చిత్రపటం ముందు జపించడం భక్తిని పెంచుతుంది',
      'అనంతరం "శ్రీ రామ జయ రామ జయ జయ రామ" మంత్రాన్ని 108 సార్లు జపించవచ్చు',
      'రామ నవమి, ఏకాదశి మరియు ప్రతిరోజూ ఉదయం ఈ శ్లోకం పఠించడం మంచి ఆచారం',
      'ఇది విష్ణు సహస్రనామం ముగింపులో వచ్చే ప్రసిద్ధ శ్లోకం'
    ],
  },
  {
    id:            'saraswati-namastubhyam',
    theme:         'saraswati',
    number:        'మంత్రం - 15',
    deity:         'Goddess Saraswati',
    nameTE:        'సరస్వతి నమస్తుభ్యం',
    navLabel:      'సరస్వతి ప్రార్థన\nSaraswati Prarthana',
    navIcon:       '🦢',
    image:         'assets/images/saraswati.png',
    badge:         'Prayer Shloka',
    mantraTE:      'సరస్వతి నమస్తుభ్యం వరదే కామరూపిణి ।\nవిద్యారంభం కరిష్యామి సిద్ధిర్భవతు మే సదా ॥',
    mantraEN:      'Saraswati Namastubhyam Varade Kamarupini\nVidyarambham Karishyami Siddhir Bhavatu Me Sada',
    largeText:     true,
    defaultTarget: 11,
    targets:       [1, 3, 11, 21],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం చదువు ప్రారంభించే ముందు',
      'పరీక్ష, ఇంటర్వ్యూ లేదా కొత్త విద్యను ప్రారంభించే ముందు',
      'వసంత పంచమి (శ్రీ పంచమి) రోజున'
    ],
    countBadges: [
      { value: 11, style: 'count-low' },
      { value: 21, style: 'count-mid' }
    ],
    benefitsTE: [
      'విద్యలో ఏకాగ్రత పెరుగుతుంది',
      'జ్ఞాపకశక్తి మెరుగుపడుతుంది',
      'జ్ఞానం మరియు వివేకం అభివృద్ధి చెందుతాయి',
      'వాక్పటిమ, మాటతీరు మెరుగుపడతాయి',
      'కళలు, సంగీతం, సాహిత్యంలో అభివృద్ధికి దైవ అనుగ్రహం',
      'చదువుపై ఆసక్తి మరియు ఆత్మవిశ్వాసం పెరుగుతాయి'
    ],
    benefitsEN: [
      'Improves concentration in studies',
      'Enhances memory and learning',
      'Increases wisdom and understanding',
      'Develops eloquence and communication skills',
      'Seeks blessings for education, arts, and knowledge',
      'Builds confidence in learning and examinations'
    ],
    tips: [
      'చదువు ప్రారంభించే ముందు ఈ శ్లోకం పఠించడం మంచి ఆచారం',
      'సరస్వతీ దేవి చిత్రపటం ముందు దీపం వెలిగించి జపించవచ్చు',
      'తెలుపు లేదా పసుపు రంగు పూలు సమర్పించడం శుభప్రదంగా భావిస్తారు',
      'ఈ శ్లోకం తరువాత "ఓం ఐం సరస్వత్యై నమః" మంత్రాన్ని 108 సార్లు జపించవచ్చు'
    ],
  },
  {
    id:            'om-namo-narayanaya',
    theme:         'vishnu',
    number:        'మంత్రం - 16',
    deity:         'Lord Vishnu',
    nameTE:        'ఓం నమో నారాయణాయ',
    navLabel:      'ఓం నమో నారాయణాయ\nOm Namo Narayanaya',
    navIcon:       '🪷',
    image:         'assets/images/om-namo-narayanaya.png',
    badge:         'Maha Mantra',
    mantraTE:      'ఓం నమో నారాయణాయ',
    mantraEN:      'Om Namo Narayanaya',
    largeText:     true,
    defaultTarget: 108,
    targets:       [11, 21, 54, 108],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం పూజ అనంతరం',
      'సాయంత్రం',
      'ఏకాదశి, గురువారం రోజుల్లో'
    ],
    countBadges: [
      { value: 11, style: 'count-low' },
      { value: 108, style: 'count-high' }
    ],
    benefitsTE: [
      'కుటుంబంలో శాంతి',
      'ఐశ్వర్యం కోసం ప్రార్థన',
      'దైవ రక్షణ',
      'కుటుంబ సభ్యుల శ్రేయస్సు',
      'ఆధ్యాత్మిక పురోగతి'
    ],
    benefitsEN: [
      'Peace in the family',
      'Prayer for prosperity',
      'Divine protection',
      'Welfare of family members',
      'Spiritual growth'
    ],
    tips: [
      'ప్రతిరోజూ 108 సార్లు జపించడం ఎంతో శ్రేష్ఠం',
      'తులసి మాలతో జపించడం మంచిది',
      'శ్రీ మహావిష్ణువు లేదా శ్రీకృష్ణుని పటం ముందు పఠించాలి'
    ],
  },
  {
    id:            'mahalakshmi-mantra',
    theme:         'lakshmi',
    number:        'మంత్రం - 17',
    deity:         'Goddess Lakshmi',
    nameTE:        'ఓం శ్రీం మహాలక్ష్మ్యై నమః',
    navLabel:      'మహాలక్ష్మి మంత్రం\nMahalakshmi Mantra',
    navIcon:       '🌸',
    image:         'assets/images/lakshmi.png',
    badge:         'Prosperity Mantra',
    mantraTE:      'ఓం శ్రీం మహాలక్ష్మ్యై నమః',
    mantraEN:      'Om Shreem Mahalakshmyai Namah',
    largeText:     true,
    defaultTarget: 108,
    targets:       [11, 21, 54, 108],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం పూజ అనంతరం',
      'సాయంత్రం (గోధూళి వేళ)',
      'శుక్రవారం, పౌర్ణమి, దీపావళి రోజుల్లో'
    ],
    countBadges: [
      { value: 11, style: 'count-low' },
      { value: 108, style: 'count-high' }
    ],
    benefitsTE: [
      'ఐశ్వర్యం వృద్ధి చెందుతుంది',
      'ఆर्थिक స్థిరత్వం కలుగుతుంది',
      'కుటుంబ సౌభాగ్యం లభిస్తుంది',
      'జీవితంలో సంతృప్తి, ఆనందం చేకూరుతాయి',
      'లక్ష్మీదేవి సంపూర్ణ అనుగ్రహం'
    ],
    benefitsEN: [
      'Attracts wealth and prosperity',
      'Brings financial stability',
      'Ensures family well-being',
      'Provides contentment and happiness',
      'Invokes the blessings of Goddess Lakshmi'
    ],
    tips: [
      'శుక్రవారం పూజలో తప్పక జపించాలి',
      'స్పటిక మాల లేదా తామర గింజల మాలతో జపిస్తే విశేష ఫలితం',
      'లక్ష్మీదేవి చిత్రపటం ముందు దీపం వెలిగించి, ఎర్రటి పూలు లేదా తామర పూలు సమర్పించాలి'
    ],
  },
  {
    id:            'shiva-panchakshari-stotram',
    theme:         'shiva',
    number:        'మంత్రం - 18',
    deity:         'Lord Shiva',
    nameTE:        'శివ పంచాక్షరి స్తోత్రం',
    navLabel:      'Panchakshari\nStotram',
    navIcon:       '🔱',
    image:         'assets/images/shiva.png',
    badge:         'Panchakshari Stotram',
    mantraTE:      'ఓం నమః శివాయ శివాయ నమః ఓం\nఓం నమః శివాయ శివాయ నమః ఓం\n\nనాగేంద్రహారాయ త్రిలోచనాయ\nభస్మాంగరాగాయ మహేశ్వరాయ ।\nనిత్యాయ శుద్ధాయ దిగంబరాయ\nతస్మై "న" కారాయ నమః శివాయ ॥ 1 ॥\n\nమందాకినీ సలిల చందన చర్చితాయ\nనందీశ్వర ప్రమథనాథ మహేశ్వరాయ ।\nమందార ముఖ్య బహుపుష్ప సుపూజితాయ\nతస్మై "మ" కారాయ నమః శివాయ ॥ 2 ॥\n\nశివాయ గౌరీ వదనాబ్జ బృంద\nసూర్యాయ దక్షాధ్వర నాశకాయ ।\nశ్రీ నీలకంఠాయ వృషభధ్వజాయ\nతస్మై "శి" కారాయ నమః శివాయ ॥ 3 ॥\n\nవశిష్ఠ కుంభోద్భవ గౌతమార్య\nమునీంద్ర దేవార్చిత శేఖరాయ ।\nచంద్రార్క వైశ్వానర లోచనాయ\nతస్మై "వ" కారాయ నమః శివాయ ॥ 4 ॥\n\nయజ్ఞ-స్వరూపాయ జటాధరాయ\nపినాక హస్తాయ సనాతనాయ ।\nదివ్యాయ దేవాయ దిగంబరాయ\nతస్మై "య" కారాయ నమః శివాయ ॥ 5 ॥\n\nపంచాక్షరమిదం పుణ్యం యః పఠేచ్ఛివ సన్నిధౌ ।\nశివలోకమవాప్నోతి శివేన సహ మోదతే ॥',
    mantraEN:      'Om Namah Shivaya Shivaya Namah Om\nOm Namah Shivaya Shivaya Namah Om\n\nNagendra Haraya Trilochanaya\nBhasmanga Ragaya Maheshwaraya\nNityaya Shuddhaya Digambaraya\nTasmai "Na" Karaya Namah Shivaya || 1 ||\n\nMandakini Salila Chandana Charchitaya\nNandeeshwara Pramathanatha Maheshwaraya\nMandara Mukhya Bahupushpa Supujitaya\nTasmai "Ma" Karaya Namah Shivaya || 2 ||\n\nShivaya Gouri Vadanabja Brunda\nSuryaya Dakshadhvara Nashakaya\nSri Neelakanthaya Vrushabhadhwajaya\nTasmai "Shi" Karaya Namah Shivaya || 3 ||\n\nVashishtha Kumbhodbhava Gautamarya\nMuneendra Devarchita Shekharaya\nChandrarka Vaishwanara Lochanaya\nTasmai "Va" Karaya Namah Shivaya || 4 ||\n\nYagna Swarupaya Jatadharaya\nPinaka Hastaya Sanatanaya\nDivyaya Devaya Digambaraya\nTasmai "Ya" Karaya Namah Shivaya || 5 ||\n\nPanchaksharamidam Punyam Yah Pathet Shiva Sannidhau\nShivalokam Avapnoti Shivena Saha Modate',
    largeText:     false,
    defaultTarget: 1,
    targets:       [1, 3, 11],
    bestTime: [
      'బ్రహ్మ ముహూర్తం',
      'ఉదయం స్నానం తరువాత',
      'సాయంత్రం ప్రదోష కాలం',
      'సోమవారం',
      'మహాశివరాత్రి'
    ],
    countBadges: [
      { value: 1, style: 'count-low' },
      { value: 3, style: 'count-mid' },
      { value: 11, style: 'count-high' }
    ],
    benefitsTE: [
      'శివభక్తి మరింత గాఢమవుతుంది',
      'మనస్సుకు ప్రశాంతత కలుగుతుంది',
      'అహంకారం, కోపం వంటి దోషాలను తగ్గించడానికి ఆధ్యాత్మిక సాధనగా ఉపయోగపడుతుంది',
      'ధ్యానంలో ఏకాగ్రత పెరుగుతుంది',
      'శివపంచాక్షర మంత్రంపై భక్తి మరియు అవగాహన పెరుగుతుంది',
      'ఆధ్యాత్మిక పురోగతికి దోహదపడుతుంది',
      'కుటుంబ శాంతి మరియు మానసిక స్థిరత్వం కోసం భక్తులు దీనిని పారాయణం చేస్తారు',
      'ఈ స్తోత్రంలోని ఐదు శ్లోకాలు "న", "మ", "శి", "వ", "య" అనే అక్షరాలను మహిమాపరుస్తాయి'
    ],
    benefitsEN: [
      'Deepens devotion to Lord Shiva',
      'Brings peace and mental clarity',
      'Supports inner purification and self-discipline',
      'Improves concentration during meditation',
      'Helps devotees contemplate the meaning of the sacred Panchakshari Mantra',
      'Encourages spiritual growth',
      'Traditionally recited for peace, protection, and divine grace',
      'Each verse glorifies one syllable of the mantra: Na-Ma-Shi-Va-Ya'
    ],
    tips: [
      'పారాయణానికి ముందు "ఓం నమః శివాయ" మంత్రాన్ని 108 సార్లు జపించవచ్చు',
      'రుద్రాక్ష మాలతో జపించడం సంప్రదాయంలో ప్రాచుర్యం పొందింది',
      'శివలింగానికి అభిషేకం చేసి ఈ స్తోత్రం పారాయణం చేస్తే మరింత భక్తి భావం కలుగుతుంది',
      'బిల్వదళాలు సమర్పించడం శివారాధనలో శుభప్రదంగా భావిస్తారు',
      'ప్రతి సోమవారం లేదా ప్రదోష సమయంలో దీనిని నిత్య పారాయణంగా చేసుకోవచ్చు'
    ],
  },
];
