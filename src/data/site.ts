// Site-wide settings. Edit these, not the page files.
export const site = {
  name: 'Open Source Health Care Simulation',
  short: 'OSHCS',
  url: 'https://oshcsim.com',
  maintainer: 'Zach Bromet',
  license: {
    name: 'CC BY-NC-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  },
  // Existing Google Form used for model requests and site feedback.
  requestForm: 'https://docs.google.com/forms/d/e/1FAIpQLSfjaTnjS8mALbhJL7MQ-04t2NnVzK6xZfOzspg9rPi2QBKJFA/viewform',
  // GitHub repository that holds the site and the release files.
  repo: 'zachb4/oshcsim',
  // GoatCounter site code, e.g. 'oshcsim' for https://oshcsim.goatcounter.com. Leave empty to turn analytics off.
  goatcounter: '',
  // Shown in material estimates.
  prices: {
    checked: 'December 2026',
    pla: '$18 to $24 per kg',
    resin: 'about $25 per kg',
  },
};

export const releaseUrl = (tag: string, file: string) =>
  `https://github.com/${site.repo}/releases/download/${tag}/${file}`;
