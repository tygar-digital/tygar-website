import data from '../data/content.json';

/** Alternative zum Formular: mailto-Link mit vorausgefülltem Betreff und Text (Texte: content.json → contact) */
export const mailto =
  `mailto:${data.brand.email}?subject=${encodeURIComponent(data.contact.mail_subject)}` +
  `&body=${encodeURIComponent(data.contact.mail_body.replace(/\n/g, '\r\n'))}`;
