const CHAPTERS = [
  { id: "fustat", kind: "ordinary", img: "assets/scene-fustat.jpg", year: "1040–1075 CE", place: { en: "Fustat & Cairo", "zh-Hant": "福斯塔特與開羅", ja: "フスタート＆カイロ", ko: "푸스타트·카이로", de: "Fustat & Kairo" }, title: { en: "Artisan of Fustat", "zh-Hant": "福斯塔特匠人", ja: "フスタートの職人", ko: "푸스타트 장인", de: "Handwerker von Fustat" }, desc: { en: "Lusterware kilns, Rawda Nilometer floods, Geniza letters, Shatranj & the Mustansiriyya famine.", "zh-Hant": "彩釉窯火、勞達島尼羅河水尺、開羅吉尼扎商書、波斯古棋與穆斯坦綏爾大饑荒。", ja: "ラスター彩窯、ラウダ島ナイル水位計、ゲニザ文書、シャトランジと大飢饉。", ko: "광택 도자기 가마, 나일강 수위계, 게니자 서한, 샤트란지와 대기근.", de: "Lüsterkeramik, Nilometer von Roda, Geniza-Briefe, Shatranj & die große Hungersnot." } },
  { id: "samarkand", kind: "ordinary", img: "assets/scene-samarkand-bowl.jpg", year: "1005–1040 CE", place: { en: "Bukhara & Samarkand", "zh-Hant": "布哈拉與撒馬爾罕", ja: "ブハラ＆サマルカンド", ko: "부하라·사마르칸트", de: "Buchara & Samarkand" }, title: { en: "Scribe of the Oasis", "zh-Hant": "綠洲抄書人", ja: "オアシスの写字生", ko: "오아시스 필경사", de: "Schreiber der Oase" }, desc: { en: "Rag-paper mills, Zij astronomical tables, Silk Road caravans & shifting Transoxiana dynasties.", "zh-Hant": "麻紙作坊、星曆抄校、絲路商隊關稅與河中王朝更迭。", ja: "麻紙工房、天文表ジージュの筆写、シルクロード隊商と河中王朝の変転。", ko: "제지 공방, 천문표 필사, 실크로드 대상과 트란스옥시아나 왕조 교체.", de: "Hadernpapiermühlen, Zij-Sterntafeln, Seidenstraßen-Karawanen & Dynastiewechsel." } },
  { id: "kaifeng", kind: "ordinary", img: "assets/scene-kaifeng.jpg", year: "1080–1115 CE", place: { en: "Kaifeng (Bianjing)", "zh-Hant": "東京汴梁（開封）", ja: "開封（汴京）", ko: "개봉 (변경)", de: "Kaifeng (Bianjing)" }, title: { en: "Woodblock Printer of Kaifeng", "zh-Hant": "汴京雕版匠", ja: "開封の彫版職人", ko: "개봉 목판 인쇄공", de: "Holzdrucker von Kaifeng" }, desc: { en: "Xiangguo Temple book fairs, imperial errata collation, Bian River grain barges & flood alerts.", "zh-Hant": "相國寺書市、雕版校勘、汴河漕運糧市與黃河水患預警。", ja: "相国寺の書市、官版校勘、汴河の漕運と黄河水害警報。", ko: "상국사 서적 시장, 목판 교감, 변하 조운과 황하 홍수 경보.", de: "Xiangguo-Buchmärkte, Druckkorrektur, Bian-Kanal-Getreide & Hochwasser." } },
  { id: "venice", kind: "ordinary", img: "assets/scene-portolan-1321.jpg", year: "1340–1375 CE", place: { en: "Venice & Murano", "zh-Hant": "威尼斯與穆拉諾", ja: "ヴェネツィア＆ムラーノ", ko: "베네치아·무라노", de: "Venedig & Murano" }, title: { en: "Artisan of Venice", "zh-Hant": "威尼斯工坊匠人", ja: "ヴェネツィアの職人", ko: "베네치아 공방 장인", de: "Handwerker von Venedig" }, desc: { en: "Murano glass kilns, Levant colleganza galleys, Rialto notary courts & the 1348 lagoon quarantine.", "zh-Hant": "穆拉諾玻璃窯火、黎凡特合夥海貿、里亞托行會與 1348 年潟湖大疫封港。", ja: "ムラーノ硝子窯、レヴァント共同海運、リアルト商業と1348年の検疫封鎖。", ko: "무라노 유리 가마, 레반트 합자 해운, 리알토 조합과 1348년 흑사병 봉쇄.", de: "Murano-Glasöfen, Levante-Galeeren, Rialto-Zünfte & die Pestquarantäne 1348." } },
  { id: "confucius", kind: "historical", img: "assets/scene-zhou-bell.jpg", year: "551–479 BCE", place: { en: "Lu · Wei · Chen-Cai", "zh-Hant": "魯·衛·陳蔡", ja: "魯・衛・陳蔡", ko: "노·위·진채", de: "Lu · Wei · Chen-Cai" }, title: { en: "Confucius", "zh-Hant": "孔子", ja: "孔子", ko: "공자", de: "Konfuzius" }, desc: { en: "Ritual governance in Lu, fourteen years of interstate counsel, Chen-Cai hardship & late editorial teaching.", "zh-Hant": "魯國禮樂之治、周遊列國十四載、陳蔡絕糧之困與晚年刪述施教。", ja: "魯の礼楽政治、十四年の諸国歴訪、陳蔡の厄と晩年の編纂教育。", ko: "노나라 예악 정치, 14년 천하 주유, 진채의 고난과 만년의 저술·강학.", de: "Ritenordnung in Lu, 14 Jahre Wanderjahre, Not in Chen-Cai & spätes Lehren." } },
  {
    "id": "alexander",
    "kind": "historical",
    "img": "assets/alexander-tetradrachm.webp",
    "year": "336–323 BCE",
    "dates": {
      "en": "336–323 BCE",
      "zh-Hant": "西元前 336–323 年",
      "ja": "紀元前336–323年",
      "ko": "기원전 336–323년",
      "de": "336–323 v. Chr."
    },
    "place": {
      "en": "Pella to Babylon",
      "zh-Hant": "佩拉至巴比倫",
      "ja": "ペラからバビロンへ",
      "ko": "펠라에서 바빌론까지",
      "de": "Von Pella nach Babylon"
    },
    "title": {
      "en": "Alexander the Great",
      "zh-Hant": "亞歷山大大帝",
      "ja": "アレクサンドロス大王",
      "ko": "알렉산드로스 대왕",
      "de": "Alexander der Große"
    },
    "desc": {
      "en": "From Pella to Babylon, follow Alexander’s campaigns and the work of ruling across languages, cities and inherited institutions.",
      "zh-Hant": "隨亞歷山大的軍隊從佩拉走到巴比倫，探看他如何治理語言與制度各異的城市。",
      "ja": "ペラからバビロンへ。アレクサンドロスの遠征をたどり、言語も都市も制度も異なる広大な領土の統治に向き合う。",
      "ko": "펠라에서 바빌론까지 알렉산드로스의 원정을 따라가며, 언어와 도시, 제도가 서로 다른 광대한 영토의 통치를 살펴본다.",
      "de": "Von Pella nach Babylon führen Alexanders Feldzüge durch Länder mit verschiedenen Sprachen, Städten und gewachsenen Institutionen, die es zu regieren gilt."
    },
    "plate": {
      "title": {
        "en": "Tetradrachm: Herakles and Zeus",
        "zh-Hant": "四德拉克馬銀幣：赫拉克勒斯與宙斯",
        "ja": "テトラドラクマ銀貨：ヘラクレスとゼウス",
        "ko": "테트라드라크마 은화: 헤라클레스와 제우스",
        "de": "Tetradrachme: Herakles und Zeus"
      },
      "institution": "The Cleveland Museum of Art",
      "detail": {
        "en": "1941.294 · Minted at Amphipolis under Alexander III, 336–323 BCE. Herakles wears a lion skin on the obverse. Seated Zeus holds an eagle and sceptre on the reverse. Gift of Dr. Jacob Hirsch.",
        "zh-Hant": "1941.294 · 亞歷山大三世在位時於安菲波利斯鑄造，西元前 336–323 年。正面的赫拉克勒斯披著獅皮，背面的宙斯端坐，手持鷹與權杖。Dr. Jacob Hirsch 捐贈。",
        "ja": "1941.294 · アレクサンドロス3世の治世、紀元前336–323年にアンフィポリスで鋳造。表面のヘラクレスは獅子の皮をかぶり、裏面ではゼウスが鷲と王笏を手に座る。Dr. Jacob Hirsch寄贈。",
        "ko": "1941.294 · 알렉산드로스 3세 재위기인 기원전 336–323년 암피폴리스에서 주조. 앞면의 헤라클레스는 사자 가죽을 쓰고, 뒷면의 제우스는 앉아서 독수리와 홀을 들고 있다. Dr. Jacob Hirsch 기증.",
        "de": "1941.294 · Unter Alexander III. in Amphipolis geprägt, 336–323 v. Chr. Vorn trägt Herakles ein Löwenfell. Hinten sitzt Zeus mit Adler und Zepter. Schenkung von Dr. Jacob Hirsch."
      },
      "licence": "CC0-1.0",
      "url": "https://www.clevelandart.org/art/1941.294",
      "width": 1200,
      "height": 588
    }
  },
  { id: "xuanzang", kind: "historical", img: "assets/scene-samarkand.jpg", year: "602–664 CE", place: { en: "Chang'an → Nalanda", "zh-Hant": "長安 → 那爛陀寺", ja: "長安 → ナーランダ", ko: "장안 → 나란다", de: "Chang'an → Nalanda" }, title: { en: "Xuanzang", "zh-Hant": "玄奘", ja: "玄奘", ko: "현장", de: "Xuanzang" }, desc: { en: "Scholarly departure dispute (627 vs 629 CE), Guazhou border crossing, Gaochang patronage & Nalanda debates.", "zh-Hant": "西行出發年學界爭議（627／629 年）、偷渡玉門關、高昌講學與那爛陀辯論。", ja: "出発年論争（627年／629年説）、瓜州越境、高昌国滞在とナーランダ論義。", ko: "서역행 연도 쟁점(627/629년), 과주 월경, 고창국 환대와 나란다 대론.", de: "Aufbruchsdebatte (627 vs. 629), Grenzübertritt bei Guazhou, Gaochang & Nalanda." } },
  { id: "charlemagne", kind: "historical", img: "assets/scene-charlemagne.jpg", year: "748–814 CE", place: { en: "Aachen · Pavia · Rome", "zh-Hant": "亞琛·帕維亞·羅馬", ja: "アーヘン・パヴィア・ローマ", ko: "아헨·파비아·로마", de: "Aachen · Pavia · Rom" }, title: { en: "Charlemagne", "zh-Hant": "查理曼", ja: "カール大帝", ko: "샤를마뉴", de: "Karl der Große" }, desc: { en: "Carolingian scriptoria & Admonitio Generalis, Missi Dominici oversight, silver denarius & Baghdad diplomacy.", "zh-Hant": "修院學塾與普遍訓諭、巡按使制、銀幣改革與巴格達白象使節。", ja: "修道院学校と一般訓令、巡察使制度、銀貨改革とバグダード使節。", ko: "수도원 학교와 보편 훈령, 순찰사 제도, 은화 개혁과 바그다드 사절.", de: "Klosterschulen & Admonitio Generalis, Königsboten, Silberdenar & Bagdad-Gesandtschaft." } },
  { id: "haytham", kind: "historical", img: "assets/scene-astrolabe.jpg", year: "965–1040 CE", place: { en: "Basra · Aswan · Cairo", "zh-Hant": "巴士拉·阿斯旺·開羅", ja: "バスラ・アスワン・カイロ", ko: "바스라·아스완·카이로", de: "Basra · Assuan · Kairo" }, title: { en: "Ibn al-Haytham", "zh-Hant": "伊本·海賽姆", ja: "イブン・ハイサム", ko: "이븐 알하이삼", de: "Ibn al-Haytham" }, desc: { en: "Nile dam survey, al-Hakim's court crisis, darkened-room camera obscura & Book of Optics experiments.", "zh-Hant": "阿斯旺水利勘測、宮廷危機、暗室析光實驗與《光學書》實證方法。", ja: "アスワン治水調査、宮廷危機、暗室光学実験と『光学の書』の実証法。", ko: "아스완 수리 조사, 궁정 위기, 암실 광학 실험과 《광학서》 실증.", de: "Nildamm-Vermessung, Hofkrise, Camera-obscura-Versuche & Buch der Optik." } },
  { id: "murasaki", kind: "historical", img: "assets/scene-murasaki-emaki.jpg", year: "973–1014 CE", place: { en: "Heian-kyo · Echizen", "zh-Hant": "平安京·越前", ja: "平安京・越前", ko: "헤이안쿄·에치젠", de: "Heian-kyo · Echizen" }, title: { en: "Murasaki Shikibu", "zh-Hant": "紫式部", ja: "紫式部", ko: "무라사키 시키부", de: "Murasaki Shikibu" }, desc: { en: "Echizen road, Empress Shoshi's Fujitsubo salon, kana aesthetics & composing The Tale of Genji.", "zh-Hant": "越前山路、中宮彰子藤壺雅集、假名物語之辯與《源氏物語》傳抄。", ja: "越前への道、中宮彰子の藤壺サロン、蛍巻の物語論と『源氏物語』執筆。", ko: "에치젠 여정, 쇼시 중궁 후지쓰보 살롱, 가나 문학론과 《겐지모노가타리》.", de: "Weg nach Echizen, Hofsalon der Kaiserin Shoshi & Das Genji-Monogatari." } },
  { id: "sina", kind: "historical", img: "assets/scene-samarkand.jpg", year: "980–1037 CE", place: { en: "Bukhara · Hamadan · Isfahan", "zh-Hant": "布哈拉·哈馬丹·伊斯法罕", ja: "ブハラ・ハマダーン・イスファハーン", ko: "부하라·하마단·이스파한", de: "Buchara · Hamadan · Isfahan" }, title: { en: "Ibn Sina (Avicenna)", "zh-Hant": "伊本·西那", ja: "イブン・スィーナー", ko: "이븐 시나", de: "Ibn Sina (Avicenna)" }, desc: { en: "Samanid royal library at 17, clinical trials of The Canon of Medicine, fortress imprisonment & Isfahan astronomy.", "zh-Hant": "十七歲入布哈拉王家藏書閣、《醫典》臨床校驗、獄中著述與伊斯法罕觀象。", ja: "17歳の王立図書館、『医学典範』臨床検証、城砦幽閉とイスファハーン天測。", ko: "17세 왕립 도서관, 《의학정전》 임상 검증, 성채 유폐와 이스파한 천문 관측.", de: "Samaniden-Bibliothek mit 17, Kanon der Medizin, Festungshaft & Sternwarte." } },
  {
    "id": "al-biruni",
    "kind": "historical",
    "img": "assets/biruni-chronology-manuscript.webp",
    "year": "997–1048 CE",
    "dates": {
      "en": "997–1048 CE",
      "zh-Hant": "西元 997–1048 年",
      "ja": "997–1048年",
      "ko": "서기 997–1048년",
      "de": "997–1048 n. Chr."
    },
    "place": {
      "en": "Khwarazm, Ghazni & Punjab",
      "zh-Hant": "花剌子模、加茲尼與旁遮普",
      "ja": "ホラズム・ガズニー・パンジャーブ",
      "ko": "호라즘·가즈니·펀자브",
      "de": "Choresmien, Ghazni & Punjab"
    },
    "title": {
      "en": "Al-Biruni",
      "zh-Hant": "比魯尼",
      "ja": "ビールーニー",
      "ko": "알비루니",
      "de": "Al-Biruni"
    },
    "desc": {
      "en": "Compare calendars across languages, study India’s intellectual traditions and test descriptions of the world through observation and calculation.",
      "zh-Hant": "比對不同語言文獻中的曆法，研讀印度的學術傳統，再以觀察與計算檢驗對世界的描述。",
      "ja": "異なる言語の暦を照合し、インドの学問の伝統を学び、観察と計算によって世界の記述を確かめる。",
      "ko": "여러 언어로 기록된 달력을 비교하고 인도의 학문 전통을 연구하며, 관찰과 계산으로 세계에 대한 설명을 검증한다.",
      "de": "Kalender verschiedener Sprachen vergleichen, Indiens gelehrte Traditionen studieren und Beschreibungen der Welt durch Beobachtung und Berechnung prüfen."
    },
    "plate": {
      "title": {
        "en": "The Chronology of Ancient Nations: title page",
        "zh-Hant": "《古代民族編年史》扉頁",
        "ja": "『古代諸民族の年代記』扉絵",
        "ko": "『고대 민족의 연대기』 표제면",
        "de": "Die Chronologie der alten Völker: Titelblatt"
      },
      "institution": "University of Edinburgh Library",
      "detail": {
        "en": "Or.Ms.161, f. 1r · Ilkhanid manuscript, 1307–1308. An anonymous illuminator frames al-Biruni’s title in gold and a blue medallion, three centuries after his work. Edinburgh holding. Public-domain reproduction via Wikimedia Commons.",
        "zh-Hant": "Or.Ms.161，第 1r 葉 · 伊兒汗國時期抄本，1307–1308 年。佚名彩飾畫師以金色邊框與藍色圓飾呈現書名，距比魯尼撰書已約三世紀。愛丁堡大學圖書館典藏，公有領域重製圖取自維基共享資源。",
        "ja": "Or.Ms.161、1r葉 · イルハン朝写本、1307–1308年。作者不詳の彩飾師が、著作成立の約三世紀後に金の枠と青いメダイヨンで書名を飾った。エディンバラ大学所蔵。ウィキメディア・コモンズのパブリックドメイン複製画像。",
        "ko": "Or.Ms.161, 1r면 · 일한국 필사본, 1307–1308년. 이름이 전해지지 않는 화가가 저술 약 3세기 뒤 금빛 테두리와 푸른 원형 장식으로 책 제목을 꾸몄다. 에든버러 대학 소장. 위키미디어 공용의 퍼블릭 도메인 복제 이미지.",
        "de": "Or.Ms.161, Bl. 1r · Ilchanidische Handschrift, 1307–1308. Ein unbekannter Buchmaler schmückt den Titel mit Goldrahmen und blauem Medaillon, drei Jahrhunderte nach al-Birunis Werk. Bestand in Edinburgh. Gemeinfreie Reproduktion von Wikimedia Commons."
      },
      "licence": "PDM-1.0",
      "url": "https://commons.wikimedia.org/wiki/File:Chronology_of_Ancient_Nations,_f.1r_miniature.jpg",
      "width": 751,
      "height": 1200
    }
  },
  {
    "id": "nasir-khusraw",
    "kind": "historical",
    "img": "assets/jerusalem-frith-1857.webp",
    "year": "1045–1077 CE",
    "dates": {
      "en": "1045–1077 CE",
      "zh-Hant": "西元 1045–1077 年",
      "ja": "1045–1077年",
      "ko": "서기 1045–1077년",
      "de": "1045–1077 n. Chr."
    },
    "place": {
      "en": "Merv, Jerusalem, Cairo & Badakhshan",
      "zh-Hant": "木鹿、耶路撒冷、開羅與巴達赫尚",
      "ja": "メルヴ・エルサレム・カイロ・バダフシャーン",
      "ko": "메르브·예루살렘·카이로·바다흐샨",
      "de": "Merw, Jerusalem, Kairo & Badachschan"
    },
    "title": {
      "en": "Nasir Khusraw",
      "zh-Hant": "納西爾·霍斯勞",
      "ja": "ナースィル・ホスロー",
      "ko": "나시르 호스로",
      "de": "Nasir-i Chusrau"
    },
    "desc": {
      "en": "Record roads, markets and sacred buildings from Merv to Cairo, then turn travel and exile into poetry and teaching.",
      "zh-Hant": "從木鹿到開羅，記下道路、市集與聖所，讓旅途見聞與流寓歲月化為詩作和傳道。",
      "ja": "メルヴからカイロまで道、市場、聖なる建築を記録し、旅と流寓の日々を詩と教えへと結びつける。",
      "ko": "메르브에서 카이로까지 길과 시장, 성스러운 건물을 기록하고, 여행과 유배의 경험을 시와 가르침으로 풀어낸다.",
      "de": "Straßen, Märkte und Heiligtümer von Merw bis Kairo beschreiben und die Erfahrungen von Reise und Exil in Dichtung und Lehre verwandeln."
    },
    "plate": {
      "title": {
        "en": "The Mosque of Omar, Jerusalem",
        "zh-Hant": "耶路撒冷的奧馬爾清真寺",
        "ja": "エルサレムのオマルのモスク",
        "ko": "예루살렘의 오마르 모스크",
        "de": "Die Omar-Moschee, Jerusalem"
      },
      "institution": "The Metropolitan Museum of Art",
      "detail": {
        "en": "66.640.2.9 · Francis Frith, 1857. Jerusalem’s rooftops lead toward the Dome of the Rock in this later view of the sanctuary Nasir visited in 1047. David Hunter McAlpin Fund, 1966.",
        "zh-Hant": "66.640.2.9 · Francis Frith，1857 年。視線越過耶路撒冷的屋頂，望向圓頂清真寺。這張後世照片帶我們回望納西爾 1047 年造訪的聖所。David Hunter McAlpin Fund，1966 年。",
        "ja": "66.640.2.9 · Francis Frith、1857年。エルサレムの屋根越しに「岩のドーム」を望む。後世の写真から、ナースィルが1047年に訪れた聖域をたどる。David Hunter McAlpin Fund、1966年。",
        "ko": "66.640.2.9 · Francis Frith, 1857년. 예루살렘의 지붕 너머로 바위의 돔이 보인다. 이 후대 사진으로 나시르가 1047년에 찾았던 성소를 돌아본다. David Hunter McAlpin Fund, 1966년.",
        "de": "66.640.2.9 · Francis Frith, 1857. Über Jerusalems Dächer schweift der Blick zum Felsendom. Diese spätere Aufnahme führt zu dem Heiligtum zurück, das Nasir 1047 besuchte. David Hunter McAlpin Fund, 1966."
      },
      "licence": "CC0-1.0",
      "url": "https://www.metmuseum.org/art/collection/search/271102",
      "width": 1200,
      "height": 853
    }
  },
  { id: "hildegard", kind: "historical", img: "assets/scene-hildegard.jpg", year: "1098–1179 CE", place: { en: "Bingen · Mainz · Trier", "zh-Hant": "賓根·美因茨·特里爾", ja: "ビンゲン・マインツ・トリーア", ko: "빙엔·마인츠·트리어", de: "Bingen · Mainz · Trier" }, title: { en: "Hildegard of Bingen", "zh-Hant": "賓根的希爾德加德", ja: "ビンゲンのヒルデガルト", ko: "빙엔의 힐데가르트", de: "Hildegard von Bingen" }, desc: { en: "Founding Rupertsberg Abbey, Physica botanical medicine, Ordo Virtutum sacred music & Mainz interdict defense.", "zh-Hant": "創建魯佩茨貝格修院、《自然博物》草藥醫坊、聖詠譜曲與美因茨教禁抗辯。", ja: "ルペルツベルク修道院創設、薬草博物学、聖歌作曲とマインツ聖務停止抗弁。", ko: "루페르츠베르크 수도원 창건, 약초 박물학, 성가 작곡과 마인츠 성무 정지 변론.", de: "Kloster Rupertsberg, Physica-Kräuterkunde, Ordo Virtutum & Mainzer Interdikt." } },
  { id: "polo", kind: "historical", img: "assets/scene-portolan-1321.jpg", year: "1254–1324 CE", place: { en: "Venice → Khanbaliq → Genoa", "zh-Hant": "威尼斯 → 大都 → 熱那亞", ja: "ヴェネツィア → 大都 → ジェノヴァ", ko: "베네치아 → 대도 → 제노바", de: "Venedig → Khanbaliq → Genua" }, title: { en: "Marco Polo", "zh-Hant": "馬可·波羅", ja: "マルコ・ポーロ", ko: "마르코 폴로", de: "Marco Polo" }, desc: { en: "Acre & Hormuz departure at 17, Pamir crossing, Yuan paper currency & dictating Il Milione in Genoa.", "zh-Hant": "十七歲由威尼斯經阿卡、帕米爾東行、元代交鈔見聞與熱那亞獄中口述行記。", ja: "17歳の東方出発、パミール越え、元朝の交鈔見聞とジェノヴァでの口述記録。", ko: "17세 동방 출정, 파미르 횡단, 원나라 교초 견문과 제노바 옥중 구술.", de: "Aufbruch mit 17 über Akkon & Pamir, Yuan-Papiergeld & Diktat in Genua." } },
  { id: "musa", kind: "historical", img: "assets/scene-mansa-atlas.jpg", year: "1280–1337 CE", place: { en: "Niani → Cairo → Timbuktu", "zh-Hant": "尼亞尼 → 開羅 → 廷巴克圖", ja: "ニアニ → カイロ → トンブクトゥ", ko: "니아니 → 카이로 → 팀북투", de: "Niani → Kairo → Timbuktu" }, title: { en: "Mansa Musa", "zh-Hant": "曼薩·穆薩", ja: "マンサ・ムーサ", ko: "만사 무사", de: "Mansa Musa" }, desc: { en: "Trans-Saharan Walata crossing, Cairo gold-price shock, Hejaz pilgrimage & Niger Bend scholarly patronage.", "zh-Hant": "穿越瓦拉塔撒哈拉商道、開羅散金致金價波動、希賈茲朝覲與廷巴克圖興學。", ja: "サハラ砂漠ワラタ横断、カイロ金相場変動、巡礼とトンブクトゥ学問振興。", ko: "사하라 왈라타 횡단, 카이로 금 시세 파동, 순례와 팀북투 학문 진흥.", de: "Sahara-Querung über Walata, Kairoer Goldschock & Gelehrsamkeit in Timbuktu." } },
  { id: "battuta", kind: "historical", img: "assets/scene-battuta.jpg", year: "1304–1369 CE", place: { en: "Tangier → Delhi → Quanzhou → Fez", "zh-Hant": "丹吉爾 → 德里 → 泉州 → 非斯", ja: "タンジェ → デリー → 泉州 → フェズ", ko: "탕헤르 → 델리 → 취안저우 → 페스", de: "Tanger → Delhi → Quanzhou → Fès" }, title: { en: "Ibn Battuta", "zh-Hant": "伊本·白圖泰", ja: "イブン・バットゥータ", ko: "이븐 바투타", de: "Ibn Battuta" }, desc: { en: "Departing Tangier at 21, Damascus jurisprudence, Delhi qadi court, Zaytun (Quanzhou) maritime trade & Fez Rihla.", "zh-Hant": "二十一歲辭丹吉爾遠行、大馬士革求學、德里任法官、泉州刺桐港商貿與非斯著遊記。", ja: "21歳のタンジェ出立、ダマスカス遊学、デリーのカーディー、泉州刺桐港と『リフラ』。", ko: "21세 탕헤르 출정, 다마스쿠스 수학, 델리 대법관, 취안저우 항구와 《여행기》.", de: "Aufbruch mit 21 in Tanger, Richter in Delhi, Hafen Quanzhou & die Rihla in Fès." } },
  { id: "zhenghe", kind: "historical", img: "assets/scene-zhenghe.jpg", year: "1371–1433 CE", place: { en: "Nanjing → Malacca → Calicut", "zh-Hant": "南京 → 滿剌加 → 古里", ja: "南京 → マラッカ → カリカット", ko: "난징 → 말라카 → 캘리컷", de: "Nanjing → Malakka → Kalikut" }, title: { en: "Zheng He", "zh-Hant": "鄭和", ja: "鄭和", ko: "정화", de: "Zheng He" }, desc: { en: "Longjiang treasure shipyard, Guoyang Qianxingban star-board navigation, monsoon turnaround & Indian Ocean diplomacy.", "zh-Hant": "龍江寶船廠造舟、過洋牽星板測北辰、印度洋季風換季與古里西洋通好。", ja: "龍江宝船廠、過洋牽星板による天測航海、季節風転換とインド洋外交。", ko: "용강 보선창 조선, 과양 견성판 천측 항해, 계절풍 전환과 인도양 외교.", de: "Longjiang-Werft, Sternenbrett-Navigation, Monsunwechsel & Indik-Diplomatie." } },
  {
    "id": "christine",
    "kind": "historical",
    "img": "assets/christine-city-of-ladies.webp",
    "year": "1390–1429 CE",
    "dates": {
      "en": "1390–1429 CE",
      "zh-Hant": "西元 1390–1429 年",
      "ja": "1390–1429年",
      "ko": "서기 1390–1429년",
      "de": "1390–1429 n. Chr."
    },
    "place": {
      "en": "Paris & Poissy",
      "zh-Hant": "巴黎與普瓦西",
      "ja": "パリとポワシー",
      "ko": "파리·푸아시",
      "de": "Paris & Poissy"
    },
    "title": {
      "en": "Christine de Pizan",
      "zh-Hant": "克里斯蒂娜·德·皮桑",
      "ja": "クリスティーヌ・ド・ピザン",
      "ko": "크리스틴 드 피장",
      "de": "Christine de Pizan"
    },
    "desc": {
      "en": "Write poetry for patrons in Paris, answer hostile accounts of women and build the City of Ladies from lives worth remembering.",
      "zh-Hant": "在巴黎為贊助者寫詩，回應貶抑女性的論述，再以值得記取的女性事蹟築起《女城》。",
      "ja": "パリの庇護者たちに詩を贈り、女性を貶める言説に応え、記憶すべき女性たちの生涯から『女の都』を築く。",
      "ko": "파리의 후원자들을 위해 시를 쓰고 여성을 폄하하는 글에 답하며, 기억할 만한 여성들의 삶으로 『여성들의 도시』를 세운다.",
      "de": "Gedichte für Förderer in Paris schreiben, frauenfeindlichen Darstellungen antworten und aus erinnerungswürdigen Lebensgeschichten die Stadt der Frauen errichten."
    },
    "plate": {
      "title": {
        "en": "Building the City of Ladies",
        "zh-Hant": "建造《女城》",
        "ja": "『女の都』の建設",
        "ko": "『여성들의 도시』 건설",
        "de": "Der Bau der Stadt der Frauen"
      },
      "institution": "Bibliothèque nationale de France, Département des Manuscrits",
      "detail": {
        "en": "Français 1178, f. 3r · Paris, 1413–1414. Workshop of the Master of the City of Ladies. Christine receives the Virtues at her desk, then builds with Reason. BnF holding. Public-domain reproduction via Wikimedia Commons.",
        "zh-Hant": "Français 1178，第 3r 葉 · 巴黎，1413–1414 年，女城大師工作坊。克里斯蒂娜先在書桌前迎接三位美德化身，再與「理性」一同砌城。BnF 典藏，公有領域重製圖取自維基共享資源。",
        "ja": "Français 1178、3r葉 · パリ、1413–1414年。「女の都の画家」工房。机に向かうクリスティーヌが三美徳を迎え、続いて「理性」と都市を築く。BnF所蔵。ウィキメディア・コモンズのパブリックドメイン複製画像。",
        "ko": "Français 1178, 3r면 · 파리, 1413–1414년. 여성들의 도시 화가 공방. 크리스틴이 책상에서 세 미덕을 맞이한 뒤 ‘이성’과 함께 도시를 짓는다. BnF 소장. 위키미디어 공용의 퍼블릭 도메인 복제 이미지.",
        "de": "Français 1178, Bl. 3r · Paris, 1413–1414. Werkstatt des Meisters der Stadt der Frauen. Christine empfängt am Schreibtisch die Tugenden und baut dann mit der Vernunft die Stadt. Bestand der BnF. Gemeinfreie Reproduktion von Wikimedia Commons."
      },
      "licence": "PDM-1.0",
      "url": "https://commons.wikimedia.org/wiki/File:La_Cit%C3%A9_des_dames_Christine_de_Pisan.jpg",
      "width": 819,
      "height": 1200
    }
  }
];
