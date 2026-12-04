(function () {
  function detailsFor(section, label, className) {
    if (!section || section.querySelector(':scope > details')) return;
    var details = document.createElement('details');
    details.className = 'references-accordion' + (className ? ' ' + className : '');
    var summary = document.createElement('summary');
    summary.textContent = label;
    details.appendChild(summary);
    while (section.firstChild) details.appendChild(section.firstChild);
    section.appendChild(details);
  }

  function prepareReferences() {
    var sources = document.getElementById('page-sources') || document.getElementById('reference-list');
    if (sources) sources.id = 'page-sources';
    if (sources && !sources.querySelector(':scope > details')) {
      var heading = sources.querySelector('h2');
      if (heading) heading.textContent = 'References';
      detailsFor(sources, 'Open references', 'references-list');
    }
    var notes = document.getElementById('course-notes');
    if (sources && notes) sources.insertAdjacentElement('afterend', notes);
    if (notes && !notes.querySelector(':scope > details')) {
      detailsFor(notes, 'Open lecture-slide notes', 'references-notes');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepareReferences);
  else prepareReferences();
})();
