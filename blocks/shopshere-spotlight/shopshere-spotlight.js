export default function decorate(block) {
  const rows = [...block.children];
  const [eyebrowRow, headingRow, descriptionRow, ctaLinkRow] = rows;

  const eyebrow = eyebrowRow?.textContent?.trim() || '';
  const heading = headingRow?.textContent?.trim() || '';
  const descriptionHtml = descriptionRow?.innerHTML?.trim() || '';
  const ctaAnchor = ctaLinkRow?.querySelector('a');
  const ctaHref = ctaAnchor?.href || ctaLinkRow?.textContent?.trim() || '';
  const ctaLabel = ctaAnchor?.textContent?.trim() || (ctaHref ? 'Explore More' : '');

  block.textContent = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'shopshere-spotlight-inner';

  if (eyebrow) {
    const badge = document.createElement('span');
    badge.className = 'spotlight-eyebrow';
    badge.textContent = eyebrow;
    wrapper.append(badge);
  }

  if (heading) {
    const title = document.createElement('h2');
    title.className = 'spotlight-heading';
    title.textContent = heading;
    wrapper.append(title);
  }

  if (descriptionHtml) {
    const desc = document.createElement('div');
    desc.className = 'spotlight-description';
    desc.innerHTML = descriptionHtml;
    wrapper.append(desc);
  }

  if (ctaHref) {
    const link = document.createElement('a');
    link.className = 'spotlight-cta button';
    link.href = ctaHref;
    link.textContent = ctaLabel;
    wrapper.append(link);
  }

  block.append(wrapper);
}
