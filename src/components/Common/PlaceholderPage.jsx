import React from 'react';

const placeholders = {
  'bid-manager': { icon: 'fa-sliders-h', title: 'Bid Manager', desc: 'Advanced bid management tools — coming soon.' },
  integrations: { icon: 'fa-plug', title: 'Integrations', desc: 'Connect Amazon Seller Central, Google Sheets, Slack and more.' },
  settings: { icon: 'fa-cog', title: 'Settings', desc: 'Account preferences and configuration options.' },
};

export const PlaceholderPage = ({ pageId }) => {
  const p = placeholders[pageId] || { icon: 'fa-circle', title: pageId, desc: 'Coming soon.' };
  return (
    <section className="page">
      <div className="placeholder-page">
        <i className={`fas ${p.icon}`}></i>
        <h2>{p.title}</h2>
        <p>{p.desc}</p>
      </div>
    </section>
  );
};

export default PlaceholderPage;
