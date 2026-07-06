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

const MANTRAS = [
  // ─── 1. Lord Shiva – Maha Mrityunjaya ───
  {
    id:            'shiva1',
    number:        '1',
    deity:         'Lord Shiva',
    nameTE:        'మహా మృత్యుంజయ మంత్రం',
    badge:         'మహాదేవ • Mahadeva',
    theme:         'shiva',
    image:         'shiva.png',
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
    image:         'shiva.png',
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
    image:         'rama.png',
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
    image:         'krishna.png',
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
    image:         'ganesha.png',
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
    image:         'hanuman.png',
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
    image:         'gayatri.png',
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
    image:         'hanuman.png',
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
    image:         'ganesha.png',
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
    image:         'ganesha.png',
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
    image:         'ganesha.png',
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
];
