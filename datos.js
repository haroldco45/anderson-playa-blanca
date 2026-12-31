/* TODO LO QUE CAMBIA DE ANDERSON ESTÁ AQUÍ. Cada texto va [español, inglés]. */
const ANDERSON = {
  muestra: true,                    // pasar a false cuando Anderson apruebe
  nombre: 'Anderson Tours',         // nombre provisional
  whatsapp: '',                     // ej. '573001234567'. Vacío: WhatsApp pregunta a quién enviarle
  cupo: 25,
  lema: ['Súbete, que Playa Blanca se vive desde el mar', 'Hop on: Playa Blanca is best lived from the sea'],
  intro: ['Un paseo en lancha para nadar, caretear y volver con la foto de toda la familia.', 'A boat trip to swim, snorkel and come home with the whole family in one photo.'],
};
const PARADAS = [
  { f: 'aerea', pos: '45% 50%', t: ['Zarpamos hacia Playa Blanca', 'We set off for Playa Blanca'], d: ['La lancha lleva hasta 25 pasajeros. Cabe la familia completa, con abuelos, primos y nietos.', 'The boat takes up to 25 passengers: room for the whole family, grandparents and cousins included.'] },
  { f: 'orilla', pos: '60% 60%', t: ['En cada parada, al agua', 'Every stop, a swim'], d: ['Aquí no se mira el mar desde lejos. La lancha para y todos a nadar.', 'No watching the sea from afar. The boat stops and everybody jumps in.'] },
  { f: 'coral', pos: '60% 60%', t: ['Careteo entre peces', 'Snorkel among the fish'], d: ['Te pones la careta, metes la cabeza y aparece otro mundo.', 'Mask on, head under, and a whole other world appears.'] },
  { f: 'mar', pos: '22% 60%', t: ['La foto familiar, dentro del mar', 'The family photo, in the sea'], d: ['Todos juntos, con el agua a la cintura y Playa Blanca detrás.', 'Everyone together, waist-deep, with Playa Blanca behind you.'] },
  { f: 'mapache', pos: '50% 48%', t: ['Los mapaches del manglar', 'The raccoons of the mangroves'], d: ['Entramos despacio entre las raíces del mangle a conocer a los vecinos más curiosos del paseo.', 'We ease in between the mangrove roots to meet the most curious neighbours on the trip.'] },
];
const CONSEJOS = [
  [['Lleva', 'Bring'], ['Toalla, gorra, agua, documento y una muda seca.', 'Towel, cap, water, ID and a dry change of clothes.']],
  [['Cuida el celular', 'Protect your phone'], ['Una bolsa impermeable: las mejores fotos se toman dentro del agua.', 'A waterproof pouch: the best photos happen in the water.']],
  [['Ponte el chaleco', 'Wear your life jacket'], ['Durante toda la navegación, grandes y chicos.', 'The whole time we are sailing, adults and children.']],
  [['Respeta el mar', 'Respect the sea'], ['No pises ni toques los corales, y no toques a los mapaches: son animales silvestres.', 'Do not step on or touch the coral, and do not touch the raccoons: they are wild animals.']],
];
const CREDITOS = [
  ['012 Playa Blanca from the Boat', 'David Shankbone', 'CC BY-SA 3.0', 'File:012_Playa_Blanca_from_the_Boat.JPG'],
  ['Playa Blanca, Barú', 'Felipeortegag', 'CC BY-SA 4.0', 'File:Playa_Blanca,_Bar%C3%BA.jpg'],
  ['Vista 3 de Playa Blanca', 'TitiNicola', 'CC BY-SA 4.0', 'File:Vista_3_de_Playa_Blanca_-_Isla_Bar%C3%BA.jpg'],
  ['Kleine Bonaire, underwater life', 'M., W. y J. Strzelecki', 'CC BY 3.0', 'File:Kleine_Bonaire-Underwater_life(js).jpg'],
  ['Common Raccoon', 'iNaturalist', 'CC0', 'File:Common_Raccoon_565712207.jpg'],
];
