const field = (name, label, type = 'string', extra = {}) => ({ name, label, type, ...extra });
const required = (name, label, type = 'string') => field(name, label, type, { required: true });
const object = (name, label, fields) => ({ name, label, type: 'object', required: true, fields });
const list = (name, label, min = 0, max = 30) => field(name, label, 'text', { list: { min, max } });

export default [{
  name: 'artist', label: 'Artist and website content', type: 'file', path: 'content/artist.json', format: 'json',
  fields: [
    object('site', 'Website title and description', [required('title', 'Website title'), required('description', 'Search description', 'text')]),
    object('photos', 'Artist photographs', [required('portrait', 'About portrait', 'image'), required('portrait_alt', 'Portrait description'), required('with_artwork', 'Artist with artwork photo', 'image'), required('with_artwork_alt', 'Artist photo description')]),
    required('introduction', 'Homepage introduction', 'text'),
    list('quotes', 'Artist quotes', 1, 10),
    list('biography', 'Biography paragraphs', 1, 10),
    object('featured_exhibition', 'Featured exhibition', [required('title', 'Exhibition title', 'text'), required('publication', 'Publication or gallery'), required('url', 'Exhibition link')]),
    list('statement', 'Artist statement paragraphs', 1, 12),
  ],
}, {
  name: 'artworks', label: 'Artworks and shop listings', type: 'file', path: 'content/artworks.json', format: 'json',
  fields: [
    { name: 'items', label: 'Artwork listings', type: 'object', list: { min: 1, max: 30 }, fields: [
      required('id', 'Page ID'), required('title', 'Artwork title'), required('reference', 'Artwork reference'),
      required('titleConfirmed', 'Title confirmed', 'boolean'), required('image', 'Artwork image', 'image'), required('alt', 'Image description'),
      field('price', 'Price'), field('availability', 'Availability'), field('description', 'Description', 'text'), field('purchaseUrl', 'Purchase link'),
    ] },
  ],
}];
