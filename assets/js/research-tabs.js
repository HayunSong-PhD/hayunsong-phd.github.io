/*
 * Research page tabs: Academic Papers / KIEP Reports / Presentations.
 *
 * Without JavaScript the tab links work as jump links and every section stays
 * visible. With JavaScript one panel is shown at a time. Links to any id inside
 * a panel (for example /publications/#kiea-2026 or #working-papers) open the
 * panel that contains it and scroll to that element.
 */
(function () {
  var nav = document.querySelector('[data-research-tabs]');
  if (!nav) return;

  var tabs = Array.prototype.slice.call(nav.querySelectorAll('[data-tab-target]'));
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute('data-tab-target'));
  });
  if (!tabs.length || panels.some(function (panel) { return !panel; })) return;

  nav.setAttribute('role', 'tablist');
  tabs.forEach(function (tab, i) {
    var panel = panels[i];
    tab.id = tab.id || 'tab-' + panel.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
  });

  function select(index, options) {
    options = options || {};
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      panels[i].hidden = !active;
    });
    if (options.focus) tabs[index].focus();
    if (options.updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + panels[index].id);
    }
  }

  function targetFromHash() {
    var hash = window.location.hash;
    if (!hash || hash.length < 2) return null;
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch (e) {
      return null;
    }
  }

  function panelIndexFor(element) {
    for (var i = 0; i < panels.length; i++) {
      if (panels[i] === element || panels[i].contains(element)) return i;
    }
    return -1;
  }

  function scrollToTarget(target, index) {
    // A link to a whole panel lands on the tab row; a link to an item lands on the item.
    var destination = target === panels[index] ? nav : target;
    window.requestAnimationFrame(function () {
      destination.scrollIntoView({ block: 'start' });
    });
  }

  function showHashTarget(scroll) {
    var target = targetFromHash();
    var index = target ? panelIndexFor(target) : -1;
    if (index < 0) {
      select(0);
      return;
    }
    select(index);
    if (scroll) scrollToTarget(target, index);
  }

  // Handle tab clicks and same-page links into a panel before the theme's
  // smooth-scroll handler sees them (it cannot scroll to a hidden panel).
  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest ? event.target.closest('a[href*="#"]') : null;
    if (!link || link.pathname !== window.location.pathname || !link.hash) return;

    var tabIndex = tabs.indexOf(link);
    var target;
    try {
      target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    } catch (e) {
      target = null;
    }
    var panelIndex = target ? panelIndexFor(target) : -1;
    if (tabIndex < 0 && panelIndex < 0) return;

    event.preventDefault();
    event.stopPropagation();

    if (tabIndex >= 0) {
      select(tabIndex, { updateHash: true });
      return;
    }
    select(panelIndex);
    if (window.history && window.history.pushState) {
      window.history.pushState(null, '', link.hash);
    }
    scrollToTarget(target, panelIndex);
  }, true);

  window.addEventListener('popstate', function () {
    showHashTarget(true);
  });

  tabs.forEach(function (tab, i) {
    tab.addEventListener('keydown', function (event) {
      var last = tabs.length - 1;
      var next = -1;
      if (event.key === 'ArrowRight') next = i === last ? 0 : i + 1;
      else if (event.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = last;
      if (next < 0) return;
      event.preventDefault();
      select(next, { focus: true, updateHash: true });
    });
  });

  window.addEventListener('hashchange', function () {
    showHashTarget(true);
  });

  document.documentElement.classList.add('has-research-tabs');
  showHashTarget(window.location.hash.length > 1);
})();
