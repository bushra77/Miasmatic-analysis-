export const CAT_META: Record<string, { label: string, color: string, bg: string, border: string, hex: string, img: string }> = {
  TH:  { label:'Tissue Holding', color:'text-blue-400', bg:'bg-blue-400/10', border:'border-blue-400/30', hex: '#60a5fa', img: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=600' },
  AF:  { label:'Artery/Haemostat', color:'text-rose-400', bg:'bg-rose-400/10', border:'border-rose-400/30', hex: '#fb7185', img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600' },
  DF:  { label:'Dissecting', color:'text-emerald-400', bg:'bg-emerald-400/10', border:'border-emerald-400/30', hex: '#34d399', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600' },
  SF:  { label:'Sponge/Special', color:'text-amber-400', bg:'bg-amber-400/10', border:'border-amber-400/30', hex: '#fbbf24', img: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=600' },
  CUT: { label:'Cutting/Suture', color:'text-purple-400', bg:'bg-purple-400/10', border:'border-purple-400/30', hex: '#c084fc', img: 'https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&q=80&w=600' },
  DRN: { label:'Drains/Catheters', color:'text-sky-400', bg:'bg-sky-400/10', border:'border-sky-400/30', hex: '#38bdf8', img: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&q=80&w=600' },
  ENT: { label:'ENT/Scopes/Retractors', color:'text-pink-400', bg:'bg-pink-400/10', border:'border-pink-400/30', hex: '#f472b6', img: 'https://images.unsplash.com/photo-1582719478250-c89402bb73e5?auto=format&fit=crop&q=80&w=600' },
  HOM: { label:'Homoeopathic', color:'text-teal-400', bg:'bg-teal-400/10', border:'border-teal-400/30', hex: '#2dd4bf', img: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&q=80&w=600' },
};

export const INSTRUMENT_CARDS = [
  // ── Tissue Holding ──────────────────────────────────────────
  { cat:'TH', q:'Which forcep holds tough structures like muscles, skin, fascia, and fibrous capsule without crushing organs?', a:'Allis Forcep', detail:'Used for grasping organs without crushing. Suitable for tough structures — muscles, skin, fascia, fibrous capsule.' },
  { cat:'TH', q:'Which forcep is used to hold delicate viscera, blood vessels, nerves, and holds the hernial sac during hernia repair?', a:'Plain Dissecting Forcep', detail:'Also used for packing gauze. Gentle on delicate structures.' },
  { cat:'TH', q:'Which forcep grips small objects easily and holds tough structures while suturing? Used for rectus sheath in abdominal closure.', a:'Toothed Dissecting Forcep', detail:'Teeth provide grip. Used to hold skin during suturing. Essential for rectus sheath closure in abdominal surgeries.' },

  // ── Artery / Haemostat ────────────────────────────────────────
  { cat:'AF', q:'Which artery forcep is used to clamp/crush the appendix base and catch-clamp-crush vessels?', a:'Straight Artery Forcep', detail:'Also used for grasping stay sutures. Catch-clamp-crush technique for vessel control.' },
  { cat:'AF', q:'Which curved forcep splits the internal oblique and transverse abdominis muscles and provides haemostasis of capillaries?', a:'Curved Artery Forcep', detail:'Holds bleeding vessels, splits muscle layers in hernioplasty. Provides haemostasis.' },
  { cat:'AF', q:'Which forcep has transverse serrations, is well-apposed, has a lock in proximal part, and is used for small delicate haemostasis?', a:'Mosquito Forcep', detail:'Mosquito forcep: small, delicate. Transverse serrations, well-apposed jaws, proximal lock.' },
  { cat:'AF', q:'Which forcep is used for peritonsillar abscess drainage and to examine the nasopharynx and take biopsies?', a:'Quinsy Forcep', detail:'Used as haemostat too. Essential in ENT — quinsy (peritonsillar abscess) drainage.' },

  // ── Dissecting ─────────────────────────────────────────────────
  { cat:'DF', q:'Which forcep explores sinus tracts, removes foreign bodies, dresses abscess cavities, and is used in I&D by Pillon method?', a:"Lister's Sinus Forcep", detail:'Key uses: exploring sinus, foreign body removal, dressing abscess cavity, releasing haematoma.' },
  { cat:'DF', q:'Which forcep picks sterilized instruments and drapes, is dipped in antiseptic solution, and has NO lock mechanism?', a:"Cheadle's Forcep", detail:'No lock = sterility maintained. Dipped in antiseptic. Transfers sterile instruments to the operating field.' },

  // ── Sponge / Special ──────────────────────────────────────────
  { cat:'SF', q:'Which forcep is used for antiseptic cleaning before/during operation, swabbing cavities, mopping oozing areas, and holds gall bladder and cervix?', a:"Rampley's Sponge Holding Forcep", detail:'Versatile: antiseptic prep, swabbing, mopping. Also holds gall bladder in cholecystectomy and cervix in gynaecology.' },
  { cat:'SF', q:'Which towel clip fixes corner draping towels, holds sucker tube, cord holding, and assists in small bone fracture reduction?', a:"Backhaus's Towel Clip", detail:'Perforating towel clip. Pointed tips pierce drapes. Also used for cord holding and fracture reduction.' },
  { cat:'SF', q:'Which towel clip fixes corners of draping towel, fixes diathermy cable, suction tube, and can hold a rib?', a:"Mayo's Towel Clip", detail:"Non-perforating towel clip. Used for diathermy & suction tube fixation. Can hold rib during thoracic surgery. Unlike Backhaus's, non-piercing." },

  // ── Cutting ────────────────────────────────────────────────────
  { cat:'CUT', q:'Which handle is used for anatomical dissection, skin incision, stab knife incision, and incising subcutaneous tissue?', a:'Bar Parker Handle (Scalpel Handle)', detail:'Takes blade numbers 10, 11, 15. Most common surgical cutting instrument.' },
  { cat:'CUT', q:'Which scissors cut sutures, debride gangrenous tissue, and cut sutures on mucous membranes and skin?', a:'Suture Cutting Curved Scissors', detail:'Curved blade allows access to deeper structures. Used for suture removal and debridement.' },
  { cat:'CUT', q:'Which scissors cut plaster, size dressings, remove circumferential bandages, and cut tougher materials?', a:'Plaster Cutting Scissors', detail:'Robust blades designed for tough materials. Essential in orthopaedic ward.' },
  { cat:'CUT', q:'Which instrument has short jaws, cross-serrated grip, ratchet lock, and is used to grasp needles while sutures are being taken?', a:'Needle Holder (Mayo-Hager)', detail:'Essential for suturing. Short jaws provide precise control. Cross-serrations prevent needle from slipping.' },

  // ── Drains & Catheters ─────────────────────────────────────────
  { cat:'DRN', q:'Which drain is made of silicon/latex, drains pus, blood, fluid from wound, and is used in pilonidal sinus and breast abscess?', a:'Corrugated Rubber Drain', detail:'Passive drain. Corrugated surface maximizes drainage surface. Used in pilonidal sinus, breast abscess.' },
  { cat:'DRN', q:'Which tube has 2 side openings plus tip, is used to assess intestinal obstruction, and decompresses sigmoid volvulus?', a:'Flatus Tube', detail:'Inserted per rectum. Decompresses sigmoid volvulus. Diagnostic in intestinal obstruction assessment.' },
  { cat:'DRN', q:'Which catheter uses a balloon near tip inflated with distilled water to make it self-retaining, kept up to 7 days, and sterilized by gamma radiation?', a:"Foley's Catheter", detail:'Standard urinary catheter. Latex balloon inflated with 5-10ml distilled water. Gamma radiation sterilization. Keep 7 days.' },
  { cat:'DRN', q:'Which catheter is used for drainage of urine from the kidney (nephrostomy), allows kidney stone passage, and is used in embryo transfer?', a:"Malecot's Catheter", detail:'Wing-tip design prevents displacement. Used in nephrostomy, urostomy, embryo transfer.' },
  { cat:'DRN', q:'Which tube is connected to the ventilator, delivers O₂, maintains airway, and prevents suffocation?', a:'Endotracheal Tube', detail:'Inserted through mouth/nose into trachea. Cuffed to prevent aspiration. Connected to ventilator.' },
  { cat:'DRN', q:'Which tube is placed through a hole in the windpipe to establish and maintain a patent airway?', a:'Tracheostomy Tube', detail:'Inner and outer cannula. Fenestrated or non-fenestrated. Used in long-term airway management.' },

  // ── ENT / Retractors / Scopes ─────────────────────────────────
  { cat:'ENT', q:'Which scope examines the sigmoid colon, anal cavity, rectum, injects piles, removes benign polyps? CI: fissure in ano.', a:'Proctoscope', detail:'Rigid scope for lower GI. CI: painful conditions like fissure in ano. Used for injection sclerotherapy of piles.' },
  { cat:'ENT', q:'Which scope evaluates children with stridor, removes foreign objects from the airway, and collects larynx tissue samples?', a:'Laryngoscope', detail:'Direct or indirect laryngoscopy. Used in paediatric stridor, foreign body removal, biopsy.' },
  { cat:'ENT', q:'Which instrument looks into the ears, views the ear canal and eardrum, diagnoses otitis media and externa, and can examine the nose?', a:'Aurioscope / Otoscope', detail:'Has speculum attachments for different sizes. Built-in light source. Essential ENT diagnostic instrument.' },
  { cat:'ENT', q:'Which retractor is used in thyroid surgery (hemithyroidectomy), superficial & deep dissection, and lymph node biopsy?', a:"Right Angle Retractor with Cat's Paw", detail:'Large, strong retractor. Cat\'s paw end for superficial; right angle for deep dissection. Used in thyroid, lymph node surgery.' },
  { cat:'ENT', q:'Which retractor has a broad gentle curved blade, retracts liver/GB/spleen, and is used in cholecystectomy for the right lobe of liver?', a:"Deaver's Retractor", detail:'Atraumatic. Broad blade distributes pressure. Used in cholecystectomy, abdominal surgery, kidney operations.' },
  { cat:'ENT', q:'Which instrument has a blunt tip that flows easily into the urethra, conforms to anatomical shape, and is used for urethral dilatation in stricture?', a:"Lister's Urethral Bougie / Calibrator", detail:'Progressive sizes. Blunt tip prevents trauma. Used for urethral stricture dilatation.' },
  { cat:'ENT', q:'Which instrument checks the extent of a fistula — its opening, depth, length, position, and track — and is used in fistula-in-ano?', a:'Fistula Probe', detail:'Malleable probe. Maps out fistula track before surgery. Essential in Parks classification of fistula-in-ano.' },

  // ── Homoeopathic ──────────────────────────────────────────────
  { cat:'HOM', q:'Which remedy has keynotes: anger on contradiction, nose block R→L, yellow thick discharge <4-8pm, sleep on abdomen?', a:'Lycopodium Clavatum', detail:'Lycopodium 200. Right-sided complaints. Bloating, flatulence. Craves sweets & warm food. Cowardly, yet domineering.' },
  { cat:'HOM', q:'Which remedy has keynotes: sedentary life, stimulants, lascivious dreams, alternate nasal obstruction, <morning?', a:'Nux Vomica', detail:'Nux Vomica: Type-A personality, workaholic, coffee/alcohol craving. Constipation with ineffectual urging. <morning.' },
  { cat:'HOM', q:'Which remedy has thick, ropy, stringy mucous expectoration, cough <cold, <morning, desires beer and sour things?', a:'Kali Bichromicum', detail:'Kali Bich 30. Stringy, rope-like mucous is pathognomonic. Sinusitis with postnasal drip. Cold, phlegmatic temperament.' },
  { cat:'HOM', q:'In the Nasal Polyp case, what was the final prescription and follow-up outcome?', a:'Lycopodium 200 (2p) + SL 30 tds × 15 days', detail:'Follow-up: Difficulty breathing ↓15%, Nose block ↓10%, Cough ↓30-60%. Totality matched Lycopodium best.' },
];

export const INSTRUMENT_QUIZ = [
  {
    q: 'Allis Forcep is primarily used to hold which type of tissue?',
    opts: ['Delicate viscera & nerves','Tough structures like muscles, skin, fascia','Sterilized instruments','Bleeding capillaries'],
    ans: 1, exp: 'Allis Forcep holds tough structures — muscles, skin, fascia, fibrous capsule — without crushing organs.'
  },
  {
    q: "Cheadle's Forcep is unique because it:",
    opts: ['Has a ratchet lock mechanism','Picks sterilized instruments and has NO lock','Is used for peritonsillar abscess','Has teeth for gripping skin during suturing'],
    ans: 1, exp: "Cheadle's Forcep: no lock, dipped in antiseptic solution, used to transfer sterile instruments to the operating field."
  },
  {
    q: "Foley's Catheter differs from Simple Rubber Catheter because it is:",
    opts: ['Smaller in size','Single use only','Self-retaining due to balloon inflated with distilled water','Made of silicone not latex'],
    ans: 2, exp: "Foley's Catheter is self-retaining: balloon near tip is inflated with distilled H₂O. Sterilized by gamma radiation. Kept up to 7 days."
  },
  {
    q: 'Proctoscope is CONTRAINDICATED in which condition?',
    opts: ['Haemorrhoids','Rectal polyp','Fissure in ano','Sigmoid volvulus'],
    ans: 2, exp: 'Proctoscope CI: Fissure in ano (painful PR examination). Also painful anal conditions. Can be used for haemorrhoids and polyps.'
  },
  {
    q: 'Which towel clip is NON-perforating and can also be used to hold a rib?',
    opts: ["Backhaus's Towel Clip","Mayo's Towel Clip","Allis Forcep","Kocher's Clamp"],
    ans: 1, exp: "Mayo's Towel Clip is non-perforating. Also fixes diathermy cable, suction tube. Can hold a rib during thoracic surgery."
  },
  {
    q: "Rampley's Sponge Holding Forcep is used in gynaecology to hold which structure?",
    opts: ['Ureter','Ovary','Cervix','Fallopian tube'],
    ans: 2, exp: "Rampley's holds the cervix in gynaecological procedures. Also used for antiseptic preparation, swabbing cavities, mopping oozing areas, and holding gall bladder."
  },
  {
    q: "Mosquito Forcep is characterized by:",
    opts: ['Broad serrated jaws for large vessel clamping','Transverse serrations, well-apposed, lock in proximal part, for small delicate haemostasis','Teeth for holding skin edges during suturing','Being used exclusively for clamping appendix base'],
    ans: 1, exp: 'Mosquito Forcep: transverse serrations, well-apposed, lock in proximal part. Used for small, delicate haemostasis of capillaries.'
  },
  {
    q: "Lister's Sinus Forcep is used in all of the following EXCEPT:",
    opts: ['Exploring sinus tracts','Releasing haematoma','Dressing abscess cavity','Fixing draping towels'],
    ans: 3, exp: "Lister's Sinus Forcep: exploring sinus, foreign body removal, dressing abscess cavity, releasing haematoma, I&D by Pillon method. Towel fixing is done by towel clips."
  },
  {
    q: 'Which instrument has 2 side openings plus a tip and is used to decompress sigmoid volvulus?',
    opts: ['Foley Catheter','Flatus Tube','Malecot Catheter','Corrugated Drain'],
    ans: 1, exp: 'Flatus Tube: 2 side openings + tip. Inserted per rectum to decompress sigmoid volvulus. Also assesses intestinal obstruction.'
  },
  {
    q: "Deaver's Retractor is best described as:",
    opts: ['Sharp-toothed retractor for skin edges','Broad gentle curved blade used to retract liver, GB, spleen atraumatically','Right angle retractor for superficial dissection','Small retractor for thyroid surgery'],
    ans: 1, exp: "Deaver's Retractor: broad, gentle, curved blade. Atraumatic — distributes pressure. Used in cholecystectomy (right lobe liver), kidney operations."
  },
  {
    q: "Needle Holder (Mayo-Hager) is characterized by:",
    opts: ['Long jaws with fine serrations for delicate suturing','Short jaws, cross-serrated, with ratchet lock for grasping needles','Being used exclusively for holding organs during dissection','Having a spring mechanism without a lock'],
    ans: 1, exp: 'Mayo-Hager Needle Holder: short jaws, cross-serrated, ratchet lock. Prevents needle slipping. Essential for suturing.'
  },
  {
    q: "Malecot's Catheter is primarily used for:",
    opts: ['Long-term urinary drainage in the bladder','Drainage of urine from the kidney (nephrostomy)','Urethral dilatation in stricture','Peritoneal dialysis'],
    ans: 1, exp: "Malecot's Catheter: wing-tip design for nephrostomy drainage. Also allows kidney stone passage and used in embryo transfer."
  },
  {
    q: "Lister's Urethral Bougie is used in:",
    opts: ['Exploration of fistula-in-ano','Urethral dilatation for stricture','Drainage of peritonsillar abscess','Examination of the ear'],
    ans: 1, exp: "Lister's Urethral Bougie: blunt tip, conforms to anatomical shape. Used for urethral stricture dilatation progressively."
  },
  {
    q: 'In the homoeopathic case of nasal polyp, which remedy was finally prescribed?',
    opts: ['Nux Vomica 200','Kali Bichromicum 30','Lycopodium 200','Pulsatilla 200'],
    ans: 2, exp: 'Lycopodium 200 was prescribed. Totality: anger on contradiction, R→L nose block, yellow discharge <4-8pm, sleep on abdomen. SL 30 tds × 15 days.'
  },
  {
    q: 'Kali Bichromicum is indicated when the mucous is:',
    opts: ['Thin, watery, and profuse','Thick, ropy, and stringy','Yellow and thick with nasal block R→L','Frothy and blood-tinged'],
    ans: 1, exp: 'Kali Bich keynote: thick, ropy, STRINGY mucous (can be drawn into long threads). Pathognomonic for the remedy.'
  },
  {
    q: "Quinsy Forcep is specifically used for:",
    opts: ['Clamping vessels during thyroid surgery','Peritonsillar abscess drainage and nasopharynx examination','Grasping appendix base during appendicectomy','Exploring fistula tracts'],
    ans: 1, exp: 'Quinsy Forcep: used for peritonsillar abscess (quinsy) drainage. Also used to examine nasopharynx and take biopsies.'
  },
  {
    q: 'Plaster cutting scissors differ from suture cutting scissors because they are designed for:',
    opts: ['Cutting fine sutures on mucous membranes','Cutting tougher materials like plaster and circumferential bandages','Debridement of gangrenous tissue only','Cutting skin during surgical incision'],
    ans: 1, exp: 'Plaster cutting scissors: robust blades for tough materials. Sizing dressings, removing circumferential bandages, cutting plaster. Essential in orthopaedics.'
  },
  {
    q: "Right Angle Retractor with Cat's Paw is primarily used in:",
    opts: ['Rectal surgery','Thyroid surgery and lymph node biopsy','Urological procedures','Cardiac surgery'],
    ans: 1, exp: "Right Angle + Cat's Paw retractor: thyroid surgery (hemithyroidectomy), superficial & deep dissection, lymph node biopsy. Large, strong retractor."
  },
  {
    q: 'Toothed Dissecting Forcep differs from Plain Dissecting Forcep in that it:',
    opts: ['Is used for delicate viscera and blood vessels','Grips tough structures easily and holds skin during suturing and is used for rectus sheath closure','Has no locking mechanism and is used for packing gauze','Is dipped in antiseptic before use'],
    ans: 1, exp: 'Toothed: grips tough structures (skin, fascia). Plain: delicate structures (viscera, vessels, nerves). Toothed used for rectus sheath closure in abdominal surgery.'
  },
  {
    q: 'Nux Vomica as a constitutional type is associated with all of the following EXCEPT:',
    opts: ['Sedentary lifestyle and over-mental exertion','Desire for stimulants like coffee and alcohol','Thick ropy stringy mucous as a pathognomonic keynote','Lascivious dreams and irritable temperament'],
    ans: 2, exp: 'Thick ropy stringy mucous is pathognomonic for KALI BICHROMICUM, not Nux Vomica. Nux Vomica: sedentary, stimulants, lascivious dreams, irritable, <morning.'
  },
];
