
document.querySelectorAll('.chips[data-filter]').forEach(function (group) {
  var list = document.querySelector(group.dataset.filter);
  if (!list) return;

  group.addEventListener('click', function (event) {
    var chip = event.target.closest('.chip');
    if (!chip) return;

    group.querySelectorAll('.chip').forEach(function (c) {
      c.classList.toggle('is-active', c === chip);
    });
    list.dataset.category = chip.dataset.value;
    applyFilters(list);
  });
});

var doctorSearch = document.getElementById('doctor-search');
if (doctorSearch) {
  doctorSearch.addEventListener('input', function () {
    applyFilters(document.getElementById('doctors-list'));
  });
}

function applyFilters(list) {
  var category = list.dataset.category || 'all';
  var query = doctorSearch && list.id === 'doctors-list'
    ? doctorSearch.value.trim().toLowerCase()
    : '';
  var visible = 0;

  list.querySelectorAll('[data-category]').forEach(function (card) {
    var byCategory = category === 'all' || card.dataset.category === category;
    var byText = !query || card.textContent.toLowerCase().includes(query);
    var show = byCategory && byText;
    card.hidden = !show;
    if (show) visible++;
  });

  var empty = document.getElementById('doctors-empty');
  if (empty && list.id === 'doctors-list') {
    empty.style.display = visible ? 'none' : 'block';
  }
}

var orderForm = document.getElementById('order-form');
if (orderForm) {
  var updateSummary = function () {
    var service = orderForm.elements.service;
    var option = service.options[service.selectedIndex];
    var date = orderForm.querySelector('input[name="date"]:checked');
    var time = orderForm.querySelector('input[name="time"]:checked');

    document.getElementById('sum-service').textContent = service.value;
    document.getElementById('sum-doctor').textContent = orderForm.elements.doctor.value;
    document.getElementById('sum-date').textContent = date ? date.value : 'не обрано';
    document.getElementById('sum-time').textContent = time ? time.value : 'не обрано';
    document.getElementById('sum-price').textContent = option.dataset.price + ' ₴';
  };

  orderForm.addEventListener('change', updateSummary);
  updateSummary();
}
