import data from '../data/content.json';

/** mailto-Link mit vorausgefülltem Betreff und Text (Texte: content.json → mail) */
export const mailto =
  `mailto:${data.brand.email}?subject=${encodeURIComponent(data.mail.subject)}` +
  `&body=${encodeURIComponent(data.mail.body.replace(/\n/g, '\r\n'))}`;
