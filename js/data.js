/* Family Connect - real family data
   Source: hand-drawn family tree + "Informations.xlsx".
   Loaded before app.js. Edit here, then Settings -> "Reload original family data".
   Fields: id, name, gender (M/F), dob, dod, rel (relation to Jagan), father, mother, spouse,
           marr, marrPlace, pob, native, edu, occ, work, career, travel, addr, paddr, bio, notes   */
window.FAMILY_SEED = (() => {
  const m = (id, name, gender, rel, o = {}) => ({ id, name, gender, rel, ...o });
  const n = (id, name, gender, rel, o = {}) => m(id, name, gender, rel, { since: 4, ...o, ...(o.ph ? { notes: "Name not added yet - open this person and press Edit to fill it in." } : {}) });

  const members = [
    /* ---- Generation 1: great-grandparents ---- */
    m("subba", "Subba Naidu", "M", "Great-grandfather", { spouse: "kamatchi" }),
    m("kamatchi", "Kamatchi Ammal", "F", "Great-grandmother", { spouse: "subba" }),
    m("subbaiya", "Subbaiya Naidu", "M", "Great-grandfather", { spouse: "ponnamal" }),
    m("ponnamal", "Ponnamal", "F", "Great-grandmother", { spouse: "subbaiya" }),

    /* ---- Generation 2: children of Subba Naidu & Kamatchi Ammal ---- */
    m("lakshmi", "Lakshmi Ammal", "F", "Great-aunt", { father: "subba", mother: "kamatchi", spouse: "munusamy" }),
    m("gopal", "Gopal Naidu", "M", "Great-uncle", { father: "subba", mother: "kamatchi", spouse: "dhanam" }),
    m("muthusamy", "Muthusamy Naidu", "M", "Grandfather (father's side)", {
      father: "subba", mother: "kamatchi", spouse: "venkatammal",
      occ: "Ex-Army & Tube Products of India (workman) - retired",
    }),
    m("krishnan", "Krishnan Naidu", "M", "Great-uncle", { father: "subba", mother: "kamatchi", spouse: "maram" }),

    /* ---- Generation 2: children of Subbaiya Naidu & Ponnamal ---- */
    m("munusamy", "Munusamy Naidu", "M", "Great-uncle", { father: "subbaiya", mother: "ponnamal", spouse: "lakshmi" }),
    m("venkatammal", "Venkatammal", "F", "Grandmother (father's side)", {
      father: "subbaiya", mother: "ponnamal", spouse: "muthusamy",
    }),
    m("ramaraj", "Ramaraj Naidu", "M", "Grandfather (mother's side)", {
      father: "subbaiya", mother: "ponnamal", spouse: "rukumani",
      occ: "Ex-Army & Fire engine driver, Airport Authority of India (retd), Madurai",
    }),
    m("nagaraj", "Nagaraj", "M", "Great-uncle", { father: "subbaiya", mother: "ponnamal", spouse: "kamala" }),
    m("rukumani", "Rukumani", "F", "Grandmother (mother's side)", { spouse: "ramaraj" }),

    /* ---- Generation 3: Jagan's parents, aunts and uncles ---- */
    m("paulraj", "M. Paulraj", "M", "Father", {
      father: "muthusamy", mother: "venkatammal", spouse: "uma",
      dob: "1961-04-02", dod: "2021-05-26", pob: "Dindigul",
      edu: "SSLC",
      occ: "Ex-Army & Canara Bank guard, Poonamallee (retd)",
      notes: "Passed away on 26 May 2021 (COVID-19) at Ishwarya Hospitals, Kilpauk, Chennai.",
    }),
    m("uma", "Uma Saraswathy", "F", "Mother", {
      father: "ramaraj", mother: "rukumani", spouse: "paulraj",
      dob: "1967-01-01", pob: "Madurai", edu: "HSC", occ: "Homemaker",
    }),
    m("vijaya", "Vijaya M", "F", "Paternal aunt", { father: "muthusamy", mother: "venkatammal", spouse: "krishnan_v" }),
    m("santhi", "Santhi M", "F", "Paternal aunt", { father: "muthusamy", mother: "venkatammal", spouse: "sekar" }),
    m("saravana", "Saravana M", "M", "Paternal uncle", { father: "muthusamy", mother: "venkatammal", spouse: "shasmitha" }),
    m("sakthi", "P. Bagyasakthi", "F", "Maternal aunt", { father: "ramaraj", mother: "rukumani", spouse: "prabhu" }),
    m("munisevari", "R. Munisuresh", "M", "Maternal uncle", { father: "ramaraj", mother: "rukumani", spouse: "smaltha" }),

    /* ---- In-laws ---- */
    m("rajasekaran", "Rajasekaran", "M", "Father-in-law", {
      spouse: "santha", dob: "1952-05-27",
      occ: "Majira Coats (retd), Madurai",
    }),
    m("santha", "Santha", "F", "Mother-in-law", { spouse: "rajasekaran", occ: "Homemaker" }),

    /* ---- Generation 4: Jagan, sister, wife ---- */
    m("jagan", "Jagan Paulraj", "M", "Self", {
      father: "paulraj", mother: "uma", spouse: "indira",
      dob: "1987-09-04", pob: "Madurai", native: "Silamadhadi, Dindigul",
      marr: "2017-05-29", marrPlace: "Madurai",
      edu: "BE Mechanical - Saveetha Engineering College, Chennai (77%, Distinction)\n" +
           "HSC (Group 1) - Nazareth Matriculation Higher Secondary School, Avadi, Chennai (93%)\n" +
           "SSLC (Matric) - Nazareth Matriculation Higher Secondary School, Avadi, Chennai (83%)",
      occ: "Head - Maintenance, Projects and Operational Excellence (FLSmidth, Chennai & Rajasthan)",
      work: "Jhonson Electric",
      career: "FLSmidth, Chennai & Rajasthan\nHSI Automotives, Chennai\nDelphi-TVS Diesel Systems, Chennai\nIFB Industries, Bangalore\nESAB India, Chennai",
      travel: "France, Italy, Switzerland - Delphi-TVS Diesel Systems\nJapan - IFB Industries\nThailand - ESAB India",
      addr: "Door No F-2, First Floor, Indira Tranquil Apartments, Raja Gardens, Andal Ammal Street, Nolambur, Chennai - 600095",
      paddr: "No 68, Second Cross Street, Annamalai Nagar, Avadi, Chennai - 600054, Tamil Nadu",
      notes: "Religion: Hindu\nNationality: Indian\nCommunity: Gavara Naidu",
    }),
    m("bhuvana", "Bhuvaneswari P", "F", "Sister", {
      father: "paulraj", mother: "uma",
      dob: "1992-03-19", pob: "Madurai",
      edu: "MBA - Jaya Engineering College, Avadi",
      occ: "Hypower Engineers (relieved)",
      notes: "Marital status: Married - Separated",
    }),
    m("indira", "Indira Priya Dharshini R", "F", "Wife", {
      father: "rajasekaran", mother: "santha", spouse: "jagan",
      dob: "1988-11-19",
      edu: "BE - Electrical and Electronics",
      occ: "Homemaker",
      career: "IT professional - Scientific Games (previous work experience)",
    }),

    /* ---- Generation 5 ---- */
    m("adharva", "Adharva J", "M", "Son", {
      father: "jagan", mother: "indira",
      dob: "2018-04-18", pob: "Madurai - Adhitya Hospitals, Thirumangalam",
      edu: "Grade 3 - Schram Academy, Cambridge Campus, Chennai",
    }),

    /* ======================================================================
       Extended family - from the hand-drawn sheets (family-by-family, "click" to go deeper).
       since:4 = added in tree revision 4. ph:1 = empty box on the sheet (name still to be added).
       Names read from handwriting - please double-check the ones marked (?) in README.
       ====================================================================== */
    /* -- Gopal Naidu + Dhanam (Subba Naidu's son) -- */
    n("dhanam", "Dhanam", "F", "Great-aunt (Gopal's wife)", { spouse: "gopal" }),
    n("nagalakshmi", "Nagalakshmi", "F", "Father's cousin", { father: "gopal", mother: "dhanam", spouse: "satish" }),
    n("satish", "Satish", "M", "Nagalakshmi's husband", { spouse: "nagalakshmi" }),
    n("prakash", "Prakash", "M", "Father's cousin", { father: "gopal", mother: "dhanam", spouse: "raj" }),
    n("raj", "Raj", "F", "Prakash's wife", { spouse: "prakash" }),
    n("nl_c1", "Child A", "", "Nagalakshmi's child", { father: "satish", mother: "nagalakshmi", ph: 1 }),
    n("nl_c2", "Child B", "", "Nagalakshmi's child", { father: "satish", mother: "nagalakshmi", ph: 1 }),
    n("pk_c1", "Child A", "", "Prakash's child", { father: "prakash", mother: "raj", ph: 1 }),
    n("pk_c2", "Child B", "", "Prakash's child", { father: "prakash", mother: "raj", ph: 1 }),

    /* -- Krishnan Naidu + Maram (Subba Naidu's son) -- */
    n("maram", "Maram", "F", "Great-aunt (Krishnan Naidu's wife)", { spouse: "krishnan" }),
    n("saravanan_k", "Saravanan (s/o Krishnan)", "M", "Father's cousin", { father: "krishnan", mother: "maram" }),
    n("vani", "Vani", "F", "Father's cousin", { father: "krishnan", mother: "maram" }),
    n("bavna", "Bavna", "F", "Father's cousin", { father: "krishnan", mother: "maram" }),
    n("selvi", "Selvi", "F", "Father's cousin", { father: "krishnan", mother: "maram" }),
    n("latha", "Latha", "F", "Father's cousin", { father: "krishnan", mother: "maram" }),

    /* -- Lakshmi Ammal + Munusamy Naidu -> Krishnamoorthy, Saroja, Sekar, Kumar -- */
    n("krishnamoorthy", "Krishnamoorthy", "M", "Father's cousin", { father: "munusamy", mother: "lakshmi" }),
    n("saroja", "Saroja", "F", "Father's cousin", { father: "munusamy", mother: "lakshmi", spouse: "ramaya" }),
    n("sekar", "Sekar", "M", "Uncle (Santhi's husband)", { father: "munusamy", mother: "lakshmi", spouse: "santhi" }),
    n("kumar", "Kumar", "M", "Father's cousin", { father: "munusamy", mother: "lakshmi", spouse: "booma" }),
    /* Saroja + Ramaya -> Booma, Sabari */
    n("ramaya", "Ramaya", "M", "Saroja's husband", { spouse: "saroja" }),
    n("booma", "Booma", "F", "Saroja's daughter", { father: "ramaya", mother: "saroja", spouse: "kumar" }),
    n("sabari", "Sabari", "", "Saroja's child", { father: "ramaya", mother: "saroja" }),
    /* Booma + Kumar -> Gokul, Raghuresh */
    n("gokul", "Gokul", "M", "Booma's son", { father: "kumar", mother: "booma" }),
    n("raghuresh", "Raghuresh", "M", "Booma's son", { father: "kumar", mother: "booma" }),
    /* Sekar + Santhi -> Vinoth, Dilip */
    n("vinoth", "Vinoth", "M", "Cousin", { father: "sekar", mother: "santhi", spouse: "vinodhini" }),
    n("dilip", "Dilip", "M", "Cousin", { father: "sekar", mother: "santhi" }),
    n("vinodhini", "Vinodhini", "F", "Vinoth's wife", { spouse: "vinoth" }),
    n("hana", "Hana Princess", "F", "Vinoth's daughter", { father: "vinoth", mother: "vinodhini" }),

    /* -- Muthusamy Naidu + Venkatammal: Vijaya's, Saravana's families -- */
    n("krishnan_v", "Krishnan (Vijaya's husband)", "M", "Uncle (Vijaya's husband)", { spouse: "vijaya" }),
    n("kavitha", "Kavitha", "F", "Cousin", { father: "krishnan_v", mother: "vijaya", spouse: "ramesh" }),
    n("sheela", "Sheela", "F", "Cousin", { father: "krishnan_v", mother: "vijaya", spouse: "balaji" }),
    n("sabitha", "Sabitha (Pinki)", "F", "Cousin", { father: "krishnan_v", mother: "vijaya", spouse: "senthil" }),
    n("ramesh", "Ramesh", "M", "Kavitha's husband", { spouse: "kavitha" }),
    n("balaji", "Balaji", "M", "Sheela's husband", { spouse: "sheela" }),
    n("senthil", "Senthil", "M", "Sabitha's husband", { spouse: "sabitha" }),
    n("monika", "Monika", "F", "Kavitha's daughter", { father: "ramesh", mother: "kavitha" }),
    n("pithika", "Pithika", "F", "Kavitha's daughter", { father: "ramesh", mother: "kavitha" }),
    n("raghav", "Raghav", "M", "Sheela's son", { father: "balaji", mother: "sheela" }),
    n("jashwanth", "Jashwanth", "M", "Sheela's son", { father: "balaji", mother: "sheela" }),
    n("shasmitha", "Sharmila", "F", "Aunt (Saravana's wife)", { spouse: "saravana" }),
    n("gowrishankar", "Gowrishankar", "M", "Cousin", { father: "saravana", mother: "shasmitha" }),
    n("nitish", "Nitish", "M", "Cousin", { father: "saravana", mother: "shasmitha" }),

    /* -- Ramaraj + Rukumani (maternal side): Bagyasakthi's and Munisuresh's families -- */
    n("prabhu", "S.P. Prabhu", "M", "Uncle (Bagyasakthi's husband)", { spouse: "sakthi" }),
    n("sughadharshini", "P. Sughadharshini", "F", "Cousin", { father: "prabhu", mother: "sakthi", spouse: "mahesh" }),
    n("mahesh", "Mahesh Kumar", "M", "Cousin's husband", { spouse: "sughadharshini" }),
    n("tanvika", "Tanvika M", "F", "Cousin's daughter", { father: "mahesh", mother: "sughadharshini" }),
    n("smaltha", "Narmadha", "F", "Aunt (Munisuresh's wife)", { spouse: "munisevari" }),
    n("harshitha", "R. Harshitha", "F", "Cousin", { father: "munisevari", mother: "smaltha" }),

    /* -- Nagaraj + Kamala (Subbaiya Naidu's son) -- */
    n("kamala", "Kamala", "F", "Great-aunt (Nagaraj's wife)", { spouse: "nagaraj" }),
    n("saravanan_n", "Saravanan (s/o Nagaraj)", "M", "Parents' cousin", { father: "nagaraj", mother: "kamala", spouse: "gowri" }),
    n("shiva", "Shiva", "M", "Parents' cousin", { father: "nagaraj", mother: "kamala", spouse: "jyothi" }),
    n("saritha", "Saritha", "F", "Parents' cousin", { father: "nagaraj", mother: "kamala", spouse: "bala" }),
    n("gowri", "Gowri", "F", "Saravanan's wife", { spouse: "saravanan_n" }),
    n("jyothi", "Jyothi", "F", "Shiva's wife", { spouse: "shiva" }),
    n("bala", "Bala", "M", "Saritha's husband", { spouse: "saritha" }),
    n("kavipriyan", "Kavipriyan", "M", "Saravanan's son", { father: "saravanan_n", mother: "gowri" }),
    n("rudra", "Rudra", "M", "Saravanan's son", { father: "saravanan_n", mother: "gowri" }),
    n("yeshwanth", "Yeshwanth", "M", "Shiva's son", { father: "shiva", mother: "jyothi" }),
    n("nora", "Monashree", "F", "Shiva's daughter", { father: "shiva", mother: "jyothi" }),
    n("vandhana", "Vandhana", "F", "Saritha's daughter", { father: "bala", mother: "saritha" }),
    n("akash", "Akash", "M", "Saritha's son", { father: "bala", mother: "saritha" }),
  ];

  /* ---- Individual profile photos (cropped from the family photos; each face centred, shown in a round frame).
         Only people whose photo was identified confidently are listed; everyone else keeps the empty placeholder. ---- */
  const PHOTOS = ["uma", "paulraj", "sakthi", "prabhu", "bhuvana", "indira", "jagan", "adharva", "kavitha", "vijaya", "monika", "pithika", "ramesh", "ramaraj", "rukumani", "sabitha", "senthil", "saravana", "shasmitha", "mahesh", "sughadharshini", "tanvika", "vandhana", "nagaraj", "saravanan_n", "harshitha", "dilip"];
  const REFRESHED = ["paulraj", "adharva"]; /* photos replaced in rev 7: version tag forces browsers to reload them */
  members.forEach((m) => { if (PHOTOS.includes(m.id)) m.photo = "assets/images/people/" + m.id + ".jpg" + (REFRESHED.includes(m.id) ? "?v=2" : ""); });

  const history = [
    { id: "h1", mid: "jagan", year: 1987, text: "Born in Madurai (4 Sep 1987)." },
    { id: "h2", mid: "jagan", year: 2017, text: "Married Indira Priya Dharshini on 29 May 2017 in Madurai." },
    { id: "h3", mid: "adharva", year: 2018, text: "Born at Adhitya Hospitals, Thirumangalam, Madurai (18 Apr 2018)." },
    { id: "h4", mid: "paulraj", year: 2021, text: "Passed away on 26 May 2021." },
  ];

  /* ---------- Base data: events, expenses, settlements, memories, announcements ----------
     Dates are generated relative to today, so the dashboard always shows
     upcoming events and "this month" expenses. */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const rel = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };          // n days from today
  const thisMo = (day) => { const t = new Date(); return iso(new Date(t.getFullYear(), t.getMonth(), Math.min(day, t.getDate()))); }; // day of current month (never in the future)
  const AT = Date.now(), H = 36e5, D = 864e5;

  /* ---------- 20 EXAMPLE records each (flagged sample:1 so "Settings -> Clear sample data" removes them) ---------- */
  const ALL = ["jagan", "indira", "adharva", "uma", "bhuvana", "saravana", "vijaya", "santhi"];
  const CORE = ["jagan", "indira", "adharva", "uma", "bhuvana"];

  /* ---------- Events (complete replacement, in date order) ----------
     dend = last day of a multi-day event. icon / ac = card icon and accent colour. fest:1 = Hindu festival card.
     Festival dates are the NEXT occurrence (2027) from the Tamil Nadu government holiday list / Drik Panchang:
     please re-check against your family panchangam before the day. */
  const FAM = ["jagan", "indira", "adharva", "uma", "bhuvana"];
  const fe = (id, title, cat, date, o = {}) => ({ id, title, cat, date, time: "", end: "", venue: "", org: "", parts: FAM, desc: "", rsvp: {}, ...o });
  const events = [
    fe("ev1", "Nagaraj's First Year Ceremony", "Religious/Cultural", "2026-12-07", { venue: "Nallakarupanpatti", org: "", desc: "Nagaraj's First Year Ceremony at Nallakarupanpatti.", icon: "🙏", ac: "#8064E9" }),
    fe("ev2", "Adharva Annual Day Celebrations", "Other", "2026-12-17", { dend: "2026-12-18", venue: "Schram Academy, Cambridge Campus, Chennai", org: "jagan", parts: ["jagan", "indira", "adharva", "uma"], desc: "Adharva Annual Day Celebrations (17 & 18 December).", icon: "🎭", ac: "#ec4899" }),
    fe("ev3", "Last Working Day at ESAB", "Work", "2026-12-18", { venue: "ESAB India, Chennai", org: "jagan", parts: ["jagan"], desc: "Last Working Day at ESAB.", icon: "💼", ac: "#0ea5e9" }),
    fe("ev4", "Joining Day at Johnson Electric", "Work", "2026-12-23", { org: "jagan", parts: ["jagan"], desc: "Joining Day at Johnson Electric - Head, Maintenance, Operations Excellence.", icon: "🏢", ac: "#14B8A6" }),
    fe("ev5", "Pongal Celebration", "Religious/Cultural", "2027-01-15", { venue: "Seelapadi Kuladeivan Temple", org: "uma", desc: "Pongal Celebration at Seelapadi Kuladeivan Temple.", icon: "🌾", ac: "#f59e0b" }),
    fe("ev6", "Bhuvaneswari's Birthday", "Birthday", "2027-03-19", { org: "jagan", desc: "Bhuvaneswari's Birthday.", icon: "🎂", ac: "#ec4899" }),
    fe("ev7", "Tamil New Year (Puthandu)", "Festival", "2027-04-14", { desc: "Tamil New Year (Puthandu).", icon: "🌺", ac: "#65a30d", fest: 1 }),
    fe("ev8", "Adharva's Birthday", "Birthday", "2027-04-18", { org: "indira", desc: "Adharva's Birthday.", icon: "🎂", ac: "#4169E1" }),
    fe("ev9", "Krishna Jayanthi (Janmashtami)", "Festival", "2027-08-25", { desc: "Krishna Jayanthi (Janmashtami).", icon: "🦚", ac: "#0ea5e9", fest: 1 }),
    fe("ev10", "Vinayagar Chaturthi", "Festival", "2027-09-04", { desc: "Vinayagar Chaturthi.", icon: "🐘", ac: "#f97316", fest: 1 }),
    fe("ev11", "Navaratri / Saraswathi Pooja", "Festival", "2027-09-30", { dend: "2027-10-08", desc: "Navaratri / Saraswathi Pooja.", icon: "🪷", ac: "#ec4899", fest: 1 }),
    fe("ev12", "Ayudha Pooja", "Festival", "2027-10-08", { desc: "Ayudha Pooja.", icon: "🛠️", ac: "#dc2626", fest: 1 }),
    fe("ev13", "Diwali - Festival of Lights", "Festival", "2027-10-28", { desc: "Diwali - Festival of Lights.", icon: "🎆", ac: "#f59e0b", fest: 1 }),
    fe("ev14", "Karthigai Deepam", "Festival", "2027-12-11", { desc: "Karthigai Deepam.", icon: "🪔", ac: "#ea580c", fest: 1 }),
  ];

  const ex = (id, title, amt, cat, date, paid, parts, mode, split, method, desc = "") =>
    ({ id, title, amt, cat, date, paid, parts, mode, split, method, desc, sample: 1 });
  const JI = ["jagan", "indira"];

  const expenses = [
    /* current month */
    ex("x1", "Monthly Groceries", 6800, "Groceries", thisMo(2), "jagan", JI, "equal", {}, "UPI", "Provisions and vegetables."),
    ex("x2", "Family Dinner at Hotel", 3200, "Food", thisMo(3), "jagan", CORE, "equal", {}, "Card", "Dinner with mother and sister."),
    ex("x3", "Adharva School Fees (Term 2)", 28000, "Education", thisMo(4), "jagan", JI, "equal", {}, "Bank Transfer", "Schram Academy fee."),
    ex("x4", "Mother's Medical Check-up", 4500, "Medical", thisMo(1), "bhuvana", ["uma", "bhuvana", "jagan"], "custom", { uma: 1500, bhuvana: 1500, jagan: 1500 }, "Cash", "Check-up and medicines."),
    ex("x5", "Home Repairs - Avadi House", 12000, "House Maintenance", thisMo(2), "jagan", ["jagan", "bhuvana", "uma"], "percent", { jagan: 50, bhuvana: 25, uma: 25 }, "UPI", "Plumbing and painting."),
    ex("x6", "Electricity & Water Bill", 3400, "House Maintenance", thisMo(3), "indira", JI, "equal", {}, "UPI", "Monthly bills."),
    ex("x7", "Cab to Avadi", 850, "Travel", thisMo(1), "jagan", ["jagan", "indira", "adharva"], "equal", {}, "Cash", ""),
    /* earlier months */
    ex("x8", "Festival Shopping (Diwali)", 15000, "Shopping", rel(-35), "indira", CORE, "equal", {}, "Card", "New clothes for everyone."),
    ex("x9", "Madurai Trip - Travel", 9600, "Travel", rel(-48), "jagan", ["jagan", "indira", "adharva", "uma"], "equal", {}, "UPI", "Train and cab."),
    ex("x10", "Adharva's Birthday Party", 7500, "Family Functions", rel(-40), "indira", ["jagan", "indira", "uma", "bhuvana"], "equal", {}, "Cash", "Cake, snacks and decorations."),
    ex("x11", "Groceries", 6200, "Groceries", rel(-33), "jagan", JI, "equal", {}, "UPI"),
    ex("x12", "Memorial Day Arrangements", 18000, "Family Functions", rel(-120), "jagan", ["jagan", "bhuvana", "saravana", "vijaya", "santhi"], "equal", {}, "Bank Transfer", "Food, priest and prayers."),
    ex("x13", "Anniversary Lunch", 4800, "Food", rel(-75), "jagan", ["jagan", "indira", "uma"], "equal", {}, "Card"),
    ex("x14", "Diwali Sweets & Crackers", 5200, "Family Functions", rel(-31), "uma", ["uma", "jagan", "bhuvana", "indira"], "equal", {}, "Cash"),
    ex("x15", "Adharva Tuition Fees", 6000, "Education", rel(-28), "indira", JI, "equal", {}, "UPI", "Monthly tuition."),
    ex("x16", "Fever & Medicines", 1800, "Medical", rel(-22), "jagan", JI, "equal", {}, "Cash", "Doctor visit and medicines."),
    ex("x17", "Housewarming Gift", 3500, "Shopping", rel(-18), "bhuvana", ["jagan", "bhuvana", "uma"], "custom", { jagan: 1500, bhuvana: 1000, uma: 1000 }, "UPI", "Gift for Saravana's new home."),
    ex("x18", "Gas Cylinder & Provisions", 2900, "Groceries", rel(-14), "uma", ["uma", "bhuvana"], "equal", {}, "Cash"),
    ex("x19", "Temple Visit - Travel & Donation", 4200, "Travel", rel(-60), "jagan", ["jagan", "indira", "adharva", "uma"], "equal", {}, "UPI"),
    ex("x20", "School Uniform & Books", 8400, "Education", rel(-90), "indira", JI, "equal", {}, "Card", "New academic year."),
  ];

  const st = (id, from, to, amt, day) => ({ id, from, to, amt, date: rel(day), sample: 1 });
  const settle = [
    st("s1", "bhuvana", "jagan", 3000, -20),
    st("s2", "uma", "indira", 2000, -15),
    st("s3", "saravana", "jagan", 3600, -100),
    st("s4", "vijaya", "jagan", 3600, -98),
    st("s5", "jagan", "bhuvana", 1000, -5),
    st("s6", "santhi", "jagan", 3600, -97),
    st("s7", "uma", "jagan", 1500, -45),
    st("s8", "bhuvana", "uma", 800, -12),
    st("s9", "indira", "uma", 1200, -33),
    st("s10", "jagan", "indira", 2500, -60),
    st("s11", "bhuvana", "jagan", 2000, -70),
    st("s12", "uma", "bhuvana", 1000, -8),
    st("s13", "saravana", "vijaya", 1500, -85),
    st("s14", "santhi", "saravana", 900, -80),
    st("s15", "jagan", "uma", 2000, -50),
    st("s16", "indira", "bhuvana", 700, -26),
    st("s17", "bhuvana", "indira", 1500, -38),
    st("s18", "uma", "jagan", 2200, -3),
    st("s19", "saravana", "jagan", 1800, -65),
    st("s20", "vijaya", "santhi", 1200, -55),
  ];

  const memories = [
    { id: "p1", title: "Pongal Celebration", date: rel(-330), loc: "Avadi, Chennai", cat: "Festival", desc: "The whole family together for Pongal.", mids: ["jagan", "indira", "adharva", "uma", "bhuvana"] },
    { id: "p2", title: "Wedding Anniversary", date: rel(-75), loc: "Chennai", cat: "Celebration", desc: "Jagan & Indira's anniversary lunch.", mids: ["jagan", "indira", "adharva"] },
    { id: "p3", title: "Adharva's Birthday", date: rel(-40), loc: "Nolambur, Chennai", cat: "Birthday", desc: "Cake cutting with family.", mids: ["jagan", "indira", "adharva", "uma", "bhuvana"] },
    { id: "p4", title: "Madurai Visit", date: rel(-50), loc: "Madurai", cat: "Trip", desc: "Visited relatives and Meenakshi Amman Temple.", mids: ["jagan", "indira", "adharva", "uma"] },
  ];

  const ann = [
    { id: "a1", title: "Pongal Celebration at Seelapadi Kuladeivan Temple - please confirm RSVP", desc: "Pongal on 15 January. Kindly RSVP so we can plan.", pri: "Important", date: rel(0), ev: "ev5" },
    { id: "a2", title: "Adharva Annual Day Celebrations - 17 & 18 December", desc: "Please confirm who is attending.", pri: "Normal", date: rel(-1), ev: "ev2" },
    { id: "a3", title: "Settle pending expenses before month end", desc: "Please check the Expenses page and record settlements.", pri: "Urgent", date: rel(-2) },
  ];

  const log = [
    { t: "Expense added: Adharva School Fees (Term 2)", at: AT - 2 * H },
    { t: "Event created: Pongal Celebration", at: AT - 5 * H },
    { t: "Settlement recorded: Jagan paid Bhuvaneswari", at: AT - 1 * D },
    { t: "Expense added: Family Dinner at Hotel", at: AT - 2 * D },
    { t: "Announcement: Settle pending expenses before month end", at: AT - 3 * D },
  ];

  history.push({ id: "h5", mid: "jagan", year: 2018, text: "Became a father - son Adharva born." });
  history.sort((a, b) => a.year - b.year);

  return {
    version: 1,
    treeRev: 9,    /* bump when members are added/changed here: browsers merge the new people in without touching existing edits */
    patch: [       /* one-time corrections applied only if the stored value is still the old one */
      ...PHOTOS.filter((id) => !REFRESHED.includes(id)).map((id) => ({ id, k: "photo", from: "", to: "assets/images/people/" + id + ".jpg" })),
      ...REFRESHED.map((id) => ({ id, k: "photo", from: "assets/images/people/" + id + ".jpg", to: "assets/images/people/" + id + ".jpg?v=2" })),
      { id: "sakthi", k: "name", from: "Sakthi", to: "P. Bagyasakthi" },
      { id: "sakthi", k: "gender", from: "", to: "F" },
      { id: "sakthi", k: "rel", from: "Maternal uncle/aunt", to: "Maternal aunt" },
      { id: "munisevari", k: "name", from: "Munisevari", to: "R. Munisuresh" },
      { id: "munisevari", k: "gender", from: "F", to: "M" },
      { id: "munisevari", k: "rel", from: "Maternal aunt", to: "Maternal uncle" },
      { id: "munusamy", k: "name", from: "Munusamy", to: "Munusamy Naidu" },
      { id: "smaltha", k: "name", from: "Na. Smaltha", to: "Narmadha" },
      { id: "nora", k: "name", from: "Nora", to: "Monashree" },
      { id: "shasmitha", k: "name", from: "Shasmitha", to: "Sharmila" },
    ],
    eventsRev: 1,  /* bump to replace every stored event with the list above (one time per browser) */
    baseData: 3,   /* bump to re-offer example data to browsers that only hold earlier example data */
    settings: { name: "Paulraj Family", desc: "Our family tree and records.", cur: "₹", fmt: "en-GB" },
    members, history,
    events, expenses, settle, memories, ann, log,
  };
})();
