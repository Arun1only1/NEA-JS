//  destructure

const country = {
  name: 'Nepal',
  state: 7,
  district: 77,
  isDeveloping: true,
  officials: {
    pm: 'Balen',
    president: 'Ram Chandra',
  },
};

const {
  name,
  state,
  district,
  isDeveloping,
  officials: { pm, president },
} = country;
