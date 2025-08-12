
document.addEventListener('DOMContentLoaded', () => {
  const posts = [
    { title: 'How to Price Sneakers for a Quick Sale', slug: 'price-sneakers-fast', date: '2025-08-11', excerpt: 'A 3-step pricing workflow using comps, sell-through, and ROI.' },
    { title: 'Beginner Cop Guide: Sourcing Vintage Sportswear', slug: 'vintage-thrift-cop-guide', date: '2025-08-11', excerpt: 'Where to look, what to grab, and how to avoid duds.' }
  ];
  const list = document.getElementById('postList');
  if(list){
    list.innerHTML = posts.map(p => \`<div class="card"><h3><a href="posts/\${p.slug}.html">\${p.title}</a></h3><p>\${p.excerpt}</p></div>\`).join('');
  }
});
