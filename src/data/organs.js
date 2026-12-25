// Summaries are written in our own words from the page linked in `source`.
const digestive = {
  name: 'NIDDK, digestive system',
  url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works',
}

export const organs = [
  {
    id: 'brain',
    name: 'Brain',
    system: 'Nervous system',
    summary: 'The control centre of the body. It handles thought, memory, speech and movement, and helps to run many other organs.',
    source: { name: 'MedlinePlus', url: 'https://medlineplus.gov/braindiseases.html' },
  },
  {
    id: 'eyes',
    name: 'Eyes',
    system: 'Senses',
    summary: 'The cornea and lens focus light on the retina. The retina turns light into electrical signals, and the brain turns those signals into an image.',
    source: { name: 'National Eye Institute', url: 'https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work' },
  },
  {
    id: 'teeth',
    name: 'Teeth',
    system: 'Digestive system',
    summary: 'Hard, bone-like structures that we use to eat and to speak. Under the enamel and dentin is the pulp, which holds nerves and blood vessels.',
    source: { name: 'MedlinePlus', url: 'https://medlineplus.gov/toothdisorders.html' },
  },
  {
    id: 'lungs',
    name: 'Lungs',
    system: 'Respiratory system',
    summary: 'They move oxygen from the air into the blood and take carbon dioxide out of it. This is called gas exchange.',
    source: { name: 'NHLBI', url: 'https://www.nhlbi.nih.gov/health/lungs' },
  },
  {
    id: 'heart',
    name: 'Heart',
    system: 'Circulatory system',
    summary: 'A muscle about the size of a fist. It pumps blood around the body, carrying oxygen and nutrients to every organ.',
    source: { name: 'NHLBI', url: 'https://www.nhlbi.nih.gov/health/heart' },
  },
  {
    id: 'liver',
    name: 'Liver',
    system: 'Digestive system',
    summary: 'It makes bile, which helps to digest fats, and it stores and processes nutrients before the body uses them.',
    source: digestive,
  },
  {
    id: 'stomach',
    name: 'Stomach',
    system: 'Digestive system',
    summary: 'Its muscles mix food with acid and enzymes that break down protein, then slowly pass the mixture to the small intestine.',
    source: digestive,
  },
  {
    id: 'kidneys',
    name: 'Kidneys',
    system: 'Urinary system',
    summary: 'They filter waste and extra fluid out of the blood to make urine. They also balance water and salts, and make hormones.',
    source: { name: 'NIDDK, kidneys', url: 'https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work' },
  },
  {
    id: 'intestines',
    name: 'Intestines',
    system: 'Digestive system',
    summary: 'The small intestine absorbs nutrients and water into the blood. The large intestine absorbs more water and turns waste into stool.',
    source: digestive,
  },
  {
    id: 'bones',
    name: 'Bones',
    system: 'Skeletal system',
    summary: 'A frame that supports the body and protects soft organs. Bones also store calcium, and blood cells form in their red marrow.',
    source: { name: 'NCI SEER Training', url: 'https://training.seer.cancer.gov/anatomy/skeletal/' },
  },
  {
    id: 'skin',
    name: 'Skin',
    system: 'Skin, hair and nails',
    summary: 'The largest organ of the body. It keeps fluid in and germs out, senses heat and pain, and helps to control body temperature.',
    source: { name: 'MedlinePlus', url: 'https://medlineplus.gov/skinconditions.html' },
  },
]
