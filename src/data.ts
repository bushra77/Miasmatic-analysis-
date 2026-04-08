export const remedies = [
  {
    name: "Tabaccum",
    priority: "M/K",
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/30",
    gradient: "from-red-400 to-amber-400",
    img: "https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=600",
    summary: "Very severe Meniere's attacks; vertigo < opening eyes; deathly nausea & vomiting; icy coldness with collapse",
    symptoms: [
      "Very severe attacks of Meniere's disease",
      "Vertigo < on opening eyes",
      "H/O severe deathly nausea & vomiting",
      "Icy coldness with excessive sweat; state of collapse",
      "> in open air",
      "Also: travelling sickness, IHD, Renal colic"
    ]
  },
  {
    name: "Natrum Salicylicum",
    priority: "M/K",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
    gradient: "from-purple-400 to-teal-400",
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600",
    summary: "Common symptoms; vertigo < raising head, objects tend to move to right; after effects of influenza",
    symptoms: [
      "H/O common symptoms of disease",
      "A/F — after effects of influenza",
      "Vertigo < raising head; objects tend to move to the right",
      "Debility / weakness / prostration",
      "H/O urticaria",
      "H/O haemorrhages like epistaxis",
      "< motion"
    ]
  },
  {
    name: "Theridion",
    priority: "M/K",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    gradient: "from-amber-400 to-red-400",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600",
    summary: "Vertigo with nausea on slightest motion; < closing eyes; cannot tolerate noise; tubercular diathesis",
    symptoms: [
      "Vertigo with nausea & vomiting on slightest motion",
      "< closing eyes; < riding in carriage",
      "Cannot tolerate slightest noise",
      "When indicated remedy fails",
      "Tubercular diathesis"
    ]
  },
  {
    name: "Salicylicum Acid",
    priority: "G/K",
    color: "text-teal-400",
    bg: "bg-teal-400/10",
    border: "border-teal-400/30",
    gradient: "from-teal-400 to-purple-400",
    img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=600",
    summary: "Vertigo tends to fall on left side; H/O rheumatism, urticaria, dyspepsia; < motion",
    symptoms: [
      "H/O common symptoms of disease",
      "Vertigo — tendency to fall on the LEFT side",
      "Prostration / weakness",
      "H/O rheumatism",
      "H/O urticaria",
      "H/O acidity, sourness, dyspepsia",
      "< motion"
    ]
  },
  {
    name: "Chenopodium Anthelminticum",
    priority: "G/K",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
    gradient: "from-emerald-400 to-purple-400",
    img: "https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&q=80&w=600",
    summary: "Deafness — can hear high pitch sounds; H/O worms; pain between right lower angle of scapula & spine",
    symptoms: [
      "H/O common symptoms of disease",
      "Deafness — CAN hear high pitch sounds (distinguishing)",
      "H/O pain between rt lower angle of scapula & spine",
      "H/O worms",
      "H/O rt sided hemiplegia, apoplexy, aphasia (Stroke)"
    ]
  },
  {
    name: "China Sulph",
    priority: "G/K",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    gradient: "from-amber-400 to-emerald-400",
    img: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&q=80&w=600",
    summary: "H/O suppressed malaria; symptoms with periodicity; H/O anaemia, neuralgias, loss of fluids",
    symptoms: [
      "H/O suppressed malaria",
      "Common symptoms characterized by PERIODICITY",
      "H/O anaemia",
      "H/O neuralgias",
      "> by pressure",
      "H/O loss of fluids"
    ]
  },
  {
    name: "Carboneum Sulph",
    priority: "D/K",
    color: "text-slate-400",
    bg: "bg-slate-400/10",
    border: "border-slate-400/30",
    gradient: "from-slate-400 to-teal-400",
    img: "https://images.unsplash.com/photo-1582719478250-c89402bb73e5?auto=format&fit=crop&q=80&w=600",
    summary: "A/F alcohol (neuritis) or lead (plumbism); H/O tingling, numbness, sciatica; > open air",
    symptoms: [
      "A/F abuse of alcohol (neuritis)",
      "A/F abuse of lead (plumbism)",
      "H/O common symptoms of disease",
      "H/O neuralgia, sciatica, impotency",
      "H/O tingling & numbness",
      "> in open air"
    ]
  },
  {
    name: "Pilocarpus Mur",
    priority: "D/K",
    color: "text-teal-400",
    bg: "bg-teal-400/10",
    border: "border-teal-400/30",
    gradient: "from-teal-400 to-emerald-400",
    img: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=600",
    summary: "Meniere's disease with TB background; H/O haemorrhages",
    symptoms: [
      "Meniere's disease with TB",
      "H/O haemorrhages"
    ]
  }
];

export const quizQuestions = [
  {
    q: "A patient with Meniere's disease presents with DEATHLY nausea, vomiting, icy coldness and profuse sweat, with vertigo aggravated on OPENING eyes. Which remedy?",
    options: ["Natrum Salicylicum", "Tabaccum", "Theridion", "Salicylicum Acid"],
    answer: 1,
    explanation: "TABACCUM: Severe attacks, vertigo < opening eyes, deathly nausea, icy coldness with collapse, > open air. Classic M/K remedy."
  },
  {
    q: "Meniere's disease after INFLUENZA. Vertigo < raising head with objects moving to the RIGHT. Which remedy?",
    options: ["China Sulph", "Natrum Salicylicum", "Carboneum Sulph", "Pilocarpus Mur"],
    answer: 1,
    explanation: "NATRUM SALICYLICUM: A/F influenza; vertigo < raising head; objects tend to move to the RIGHT; < motion. M/K remedy."
  },
  {
    q: "Vertigo with nausea on slightest motion, < CLOSING eyes, cannot tolerate slightest noise, tubercular diathesis. Remedy?",
    options: ["Theridion", "Tabaccum", "China Sulph", "Salicylicum Acid"],
    answer: 0,
    explanation: "THERIDION: < closing eyes (opposite of Tabaccum!), intolerance of noise, nausea on slightest motion, tubercular diathesis. M/K remedy."
  },
  {
    q: "Meniere's disease with vertigo — tendency to fall on the LEFT side. H/O rheumatism, urticaria, dyspepsia. < motion. Remedy?",
    options: ["Natrum Salicylicum", "Salicylicum Acid", "Chenopodium", "China Sulph"],
    answer: 1,
    explanation: "SALICYLICUM ACID (G/K): Falls to LEFT side (Natrum Sal falls to RIGHT). H/O rheumatism, urticaria, acidity/sourness. < motion."
  },
  {
    q: "Meniere's disease with deafness — patient can ONLY hear HIGH PITCH sounds. H/O worms, pain between right scapula and spine. Remedy?",
    options: ["Pilocarpus Mur", "Chenopodium Anthelminticum", "China Sulph", "Carboneum Sulph"],
    answer: 1,
    explanation: "CHENOPODIUM ANTHELMINTICUM (G/K): Distinctive — hears only high pitch sounds. H/O worms, pain at rt lower angle of scapula, rt-sided hemiplegia."
  },
  {
    q: "H/O suppressed MALARIA. Symptoms with marked PERIODICITY. H/O anaemia, neuralgias, loss of fluids. > by pressure. Remedy?",
    options: ["China Sulph", "Carboneum Sulph", "Salicylicum Acid", "Tabaccum"],
    answer: 0,
    explanation: "CHINA SULPH (G/K): Suppressed malaria; periodicity is KEY; anaemia; neuralgias; > pressure; loss of fluids."
  }
];

export const flashcards = [
  { front: "Tabaccum", back: "Very severe attacks of Meniere's disease\nVertigo < on opening eyes\nH/O severe deathly nausea & vomiting\nIcy coldness with excessive sweat; state of collapse", color: "#f87171" },
  { front: "Natrum Salicylicum", back: "H/O common symptoms of disease\nA/F — after effects of influenza\nVertigo < raising head; objects tend to move to the right\nDebility / weakness / prostration", color: "#a78bfa" },
  { front: "Meniere's Disease Definition", back: "Progressive, paroxysmal group:\n• Vertigo\n• Deafness\n• Tinnitus\nAge group 40–60 years", color: "#f0c060" },
  { front: "Vertigo < Closing Eyes", back: "THERIDION, Arg. nit, Sil", color: "#a78bfa" },
  { front: "Vertigo > Closing Eyes", back: "TAB (Tabaccum)", color: "#4ecdc4" },
  { front: "Etiopathology of Meniere's", back: "Rise in pressure in membranous labyrinth\ndue to OEDEMA in endolymph\n(Cause unknown)", color: "#f87171" },
  { front: "Constitutional Remedies [M/K]", back: "1. Sepia\n2. Kali carb\n3. Natrum Mur\n4. Sulphur\n5. Conium", color: "#6ee7b7" }
];
