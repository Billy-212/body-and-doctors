// Training times are for the United States. min and max differ when programs vary.
// `study` lists example topics chosen for this project; it is not an official curriculum.
const bls = { name: 'BLS', url: 'https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm' }
const blsDentists = { name: 'BLS', url: 'https://www.bls.gov/ooh/healthcare/dentists.htm' }
const ada = { name: 'ADA', url: 'https://www.ada.org/resources/careers/high-school-and-college-students' }
const ama = {
  name: 'AMA',
  url: 'https://www.ama-assn.org/medical-students/specialty-profiles/medical-specialty-choice-should-residency-training-length',
}
const abs = { name: 'American Board of Surgery', url: 'https://www.absurgery.org/check-a-certification/specialty-definitions/' }
const acp = (page) => ({
  name: 'ACP',
  url: `https://www.acponline.org/about-acp/about-internal-medicine/subspecialties-of-internal-medicine/${page}`,
})

const college = { name: 'College (bachelor’s degree)', min: 4, max: 4 }
const medicalSchool = { name: 'Medical school', min: 4, max: 4 }
const residency = (min, max = min) => ({ name: 'Residency', min, max })
const fellowship = (min, max = min) => ({ name: 'Fellowship', min, max })

// The first steps in dentistry are different from the ones in medicine.
const dentalSteps = [
  { name: 'College', min: 3, max: 4 },
  { name: 'Dental school', min: 4, max: 4 },
]

export const doctors = [
  {
    id: 'general-surgeon',
    name: 'General surgeon',
    kind: 'Surgery',
    organIds: ['stomach', 'intestines', 'liver'],
    does: 'Operates on many parts of the body, most often on organs in the abdomen, and cares for patients before and after surgery.',
    study: ['Anatomy', 'Physiology', 'Surgical technique', 'Emergency care'],
    stages: [college, medicalSchool, residency(5)],
    sources: [bls, ama, abs],
  },
  {
    id: 'orthopedic-surgeon',
    name: 'Orthopedic surgeon',
    kind: 'Surgery',
    organIds: ['bones'],
    does: 'Treats injuries and diseases of the bones, muscles, ligaments and tendons.',
    study: ['Anatomy of bones and muscles', 'Biomechanics', 'Medical imaging', 'Surgical technique'],
    stages: [college, medicalSchool, residency(5)],
    sources: [bls, ama],
  },
  {
    id: 'dentist',
    name: 'Dentist',
    kind: 'Dentistry',
    organIds: ['teeth'],
    does: 'Finds and treats problems with teeth and gums, and teaches people how to look after them.',
    study: ['Biology and chemistry', 'Anatomy of the head and mouth', 'Dental materials', 'Precise hand skills'],
    stages: dentalSteps,
    sources: [blsDentists, ada],
  },
  {
    id: 'oral-surgeon',
    name: 'Oral and maxillofacial surgeon',
    kind: 'Dentistry',
    organIds: ['teeth', 'bones'],
    does: 'Operates on the mouth, jaws and face, for example to remove impacted teeth or repair a cleft lip.',
    study: ['Dentistry', 'Anatomy of the head and neck', 'Anaesthesia', 'Surgical technique'],
    stages: [...dentalSteps, residency(4, 6)],
    sources: [blsDentists, ada],
  },
  {
    id: 'cardiologist',
    name: 'Cardiologist',
    kind: 'Medicine',
    organIds: ['heart'],
    does: 'Treats diseases of the heart and blood vessels, such as high blood pressure, valve problems and heart attacks.',
    study: ['Heart anatomy', 'Physiology of blood flow', 'Reading an ECG', 'Pharmacology'],
    stages: [college, medicalSchool, residency(3), fellowship(3)],
    sources: [bls, acp('cardiovascular-disease')],
  },
  {
    id: 'neurologist',
    name: 'Neurologist',
    kind: 'Medicine',
    organIds: ['brain'],
    does: 'Treats diseases of the brain and nervous system, such as epilepsy and Alzheimer’s disease.',
    study: ['Neuroanatomy', 'Physiology', 'Neurological examination', 'Brain imaging'],
    stages: [college, medicalSchool, residency(3, 4)],
    sources: [bls, ama],
  },
  {
    id: 'pulmonologist',
    name: 'Pulmonologist',
    kind: 'Medicine',
    organIds: ['lungs'],
    does: 'Treats diseases of the lungs and airways.',
    study: ['Lung anatomy', 'Physiology of breathing', 'Lung function tests', 'Chest imaging'],
    stages: [college, medicalSchool, residency(3), fellowship(2, 3)],
    sources: [bls, acp('pulmonary-disease')],
  },
  {
    id: 'gastroenterologist',
    name: 'Gastroenterologist',
    kind: 'Medicine',
    organIds: ['stomach', 'intestines', 'liver'],
    does: 'Treats diseases of the digestive system, including the stomach, intestines and liver.',
    study: ['Anatomy of the digestive system', 'Biochemistry', 'Nutrition', 'Endoscopy'],
    stages: [college, medicalSchool, residency(3), fellowship(3)],
    sources: [bls, acp('gastroenterology')],
  },
  {
    id: 'nephrologist',
    name: 'Nephrologist',
    kind: 'Medicine',
    organIds: ['kidneys'],
    does: 'Treats kidney diseases without surgery and looks after patients on dialysis.',
    study: ['Kidney physiology', 'Water and salt balance', 'Dialysis', 'Pharmacology'],
    stages: [college, medicalSchool, residency(3), fellowship(2)],
    sources: [bls, acp('nephrology')],
  },
  {
    id: 'ophthalmologist',
    name: 'Ophthalmologist',
    kind: 'Surgery',
    organIds: ['eyes'],
    does: 'Treats eye diseases with medicine and surgery, for example glaucoma.',
    study: ['Anatomy of the eye', 'Optics', 'Eye examination', 'Microsurgery'],
    stages: [college, medicalSchool, residency(4)],
    sources: [bls, ama],
  },
  {
    id: 'dermatologist',
    name: 'Dermatologist',
    kind: 'Medicine',
    organIds: ['skin'],
    does: 'Treats diseases of the skin, hair and nails, including skin cancer.',
    study: ['Structure of the skin', 'Immunology', 'Microbiology', 'Skin examination'],
    stages: [college, medicalSchool, residency(4)],
    sources: [bls, ama],
  },
  {
    id: 'pediatrician',
    name: 'Pediatrician',
    kind: 'Medicine',
    // Treats the whole body, so it is not linked to one organ on the map.
    organIds: [],
    does: 'Looks after babies, children and young adults: vaccinations, check-ups and common illnesses.',
    study: ['Child development', 'Vaccination', 'Infectious diseases', 'Talking with families'],
    stages: [college, medicalSchool, residency(3)],
    sources: [bls, ama],
  },
]
