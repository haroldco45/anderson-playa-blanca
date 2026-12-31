/* TODO LO QUE CAMBIA DE ANDERSON ESTÁ AQUÍ. Cada texto va [español, inglés]. */
const ANDERSON = {
  muestra: true,                    // pasar a false cuando Anderson apruebe
  nombre: 'Anderson Tours',         // nombre provisional
  whatsapp: '573508456963',         // con 57 adelante
  lanchero: 'Anderson Torres Anaya',
  lancha: 'Handy 1924',
  cupo: 25,
  musica: { archivo: 'lib/caribe.mp3', inicio: 0.25, dura: 30.47619, volumen: 0.45 }, // pista original
  lema: ['Súbete, que Playa Blanca se vive desde el mar', 'Hop on: Playa Blanca is best lived from the sea'],
  intro: ['Un paseo en lancha para nadar, caretear y volver con la foto de toda la familia.', 'A boat trip to swim, snorkel and come home with the whole family in one photo.'],
};
const PARADAS = [
  { f: 'lancha', pos: '8% 50%', arriba: true, t: ['Zarpamos en la Handy 1924', 'We set off on the Handy 1924'], d: ['Lleva hasta 25 pasajeros. Cabe la familia completa, con abuelos, primos y nietos.', 'She takes up to 25 passengers: room for the whole family, grandparents and cousins included.'] },
  { f: 'playa', pos: '38% 50%', t: ['En cada parada, al agua', 'Every stop, a swim'], d: ['Aquí no se mira el mar desde lejos. La lancha para y todos a nadar.', 'No watching the sea from afar. The boat stops and everybody jumps in.'] },
  { f: 'peces', pos: '28% 50%', t: ['Careteo entre peces', 'Snorkel among the fish'], d: ['Te pones la careta, metes la cabeza y aparece otro mundo.', 'Mask on, head under, and a whole other world appears.'] },
  { f: 'familia', pos: '55% 50%', t: ['La foto familiar, dentro del mar', 'The family photo, in the sea'], d: ['Todos juntos, con el agua a la cintura y la lancha esperando detrás.', 'Everyone together, waist-deep, with the boat waiting behind you.'] },
  { f: 'mapaches', pos: '55% 100%', baja: true, t: ['Los mapaches del manglar', 'The raccoons of the mangroves'], d: ['Entre las raíces del mangle, los vecinos más curiosos se asoman a la lancha.', 'Among the mangrove roots, the most curious neighbours come right up to the boat.'] },
];
const CONSEJOS = [
  [['Lleva', 'Bring'], ['Toalla, gorra, agua, documento y una muda seca.', 'Towel, cap, water, ID and a dry change of clothes.']],
  [['Cuida el celular', 'Protect your phone'], ['Una bolsa impermeable: las mejores fotos se toman dentro del agua.', 'A waterproof pouch: the best photos happen in the water.']],
  [['Ponte el chaleco', 'Wear your life jacket'], ['Durante toda la navegación, grandes y chicos.', 'The whole time we are sailing, adults and children.']],
  [['Respeta el mar', 'Respect the sea'], ['No pises ni toques los corales, y no toques a los mapaches: son animales silvestres.', 'Do not step on or touch the coral, and do not touch the raccoons: they are wild animals.']],
];
const CREDITOS = [
  ['012 Playa Blanca from the Boat', 'David Shankbone', 'CC BY-SA 3.0', 'File:012_Playa_Blanca_from_the_Boat.JPG'],
];
