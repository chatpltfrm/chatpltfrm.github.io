(function () {
  document.getElementById('tl_footer_year').textContent = new Date().getFullYear();

  // Pricing tabs (Cloud / On-premise), keyboard-friendly per the WAI-ARIA tabs pattern
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tl_tab'));

  function selectTab(tab) {
    tabs.forEach(function (other) {
      var isSelected = other === tab;
      other.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      other.tabIndex = isSelected ? 0 : -1;
      document.getElementById(other.getAttribute('aria-controls')).hidden = !isSelected;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var next = tabs[(index + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  // Plans with a user cap (Free: 5, Essential: 10) fade out above it, as on Stackfield
  var usersSelect = document.getElementById('tl_users');
  var cappedPlans = Array.prototype.slice.call(document.querySelectorAll('[data-max-users]'));

  var cloudPlans = document.getElementById('tl_plans_cloud');
  var largePlans = document.getElementById('tl_large');
  var billing = document.querySelector('.tl_billing');

  function updatePlans() {
    cappedPlans.forEach(function (plan) {
      var isInactive = Number(usersSelect.value) > Number(plan.getAttribute('data-max-users'));
      plan.classList.toggle('tl_plan_inactive', isInactive);
      plan.querySelector('.tl_plan_limit').hidden = !isInactive;
    });

    // "100+" swaps the plans for a contact box, as on Stackfield
    var isLarge = usersSelect.value === '100+';
    cloudPlans.hidden = isLarge;
    largePlans.hidden = !isLarge;
    billing.style.visibility = isLarge ? 'hidden' : '';
  }

  // Browsers may restore the previous choice on reload. The pricing page has
  // no user picker, only the billing switch.
  if (usersSelect) {
    usersSelect.addEventListener('change', updatePlans);
    updatePlans();
  }

  // Comparison groups fold open and shut. Without script every group stays
  // open; with it, each table starts with only its first group open.
  Array.prototype.slice.call(document.querySelectorAll('.tl_compare_toggle')).forEach(function (toggle) {
    var group = toggle.closest('tbody');
    function setOpen(isOpen) {
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      group.classList.toggle('tl_compare_closed', !isOpen);
    }
    setOpen(toggle.closest('table').querySelector('.tl_compare_toggle') === toggle);
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
  });

  // Billing period: monthly, quarterly, half-yearly or yearly, as a radio
  // group (arrow keys move the choice). Prices and their billing notes carry
  // one text per period, so the page's language decides the wording.
  var periods = Array.prototype.slice.call(document.querySelectorAll('.tl_period'));
  var prices = Array.prototype.slice.call(document.querySelectorAll('[data-yearly]'));

  function selectPeriod(choice) {
    var period = choice.getAttribute('data-period');
    periods.forEach(function (other) {
      var isChosen = other === choice;
      other.setAttribute('aria-checked', isChosen ? 'true' : 'false');
      other.tabIndex = isChosen ? 0 : -1;
    });
    prices.forEach(function (price) {
      price.textContent = price.getAttribute('data-' + period);
    });
  }

  periods.forEach(function (choice, index) {
    choice.addEventListener('click', function () { selectPeriod(choice); });
    choice.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      var next = periods[(index + (e.key === 'ArrowRight' ? 1 : periods.length - 1)) % periods.length];
      selectPeriod(next);
      next.focus();
    });
  });
})();
