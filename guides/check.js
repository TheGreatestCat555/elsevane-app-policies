(() => {
  'use strict';
  const panel = document.getElementById('quick-check');
  if (!panel) return;
  const fields = [...panel.querySelectorAll('input,select')];
  const out = panel.querySelector('output');
  const choose = (en,ru) => document.documentElement.lang === 'ru' ? ru : en;
  function update() {
    let msg = '';
    const invalid = fields.filter(x => x.type === 'number' && (!x.validity.valid || !Number.isSafeInteger(x.valueAsNumber)));
    for (const field of fields) field.setAttribute('aria-invalid', String(invalid.includes(field)));
    if (invalid.length) {
      msg = choose('Check the highlighted fields. Use whole units within the limits shown.', 'Проверьте выделенные поля. Укажите целые числа в заданных пределах.');
    } else if (panel.dataset.kind === 'kits') {
      const [a,x,b,y,drop] = fields.map(f => f.valueAsNumber);
      if (drop > a + b) {
        fields[4].setAttribute('aria-invalid','true');
        msg = choose('You cannot cancel more kits than you picked.', 'Отменённых наборов больше, чем собранных.');
      } else {
        const picked = a*x+b*y;
        const minB = Math.max(0,drop-a), maxB = Math.min(drop,b);
        const totals = [minB,maxB].map(k => (drop-k)*x+k*y).sort((l,r) => l-r);
        const [lo,hi] = totals;
        msg = lo === hi
          ? choose('Picked '+picked+' pieces. Return '+lo+' unused pieces. Keep '+(picked-lo)+' for packing.', 'Взято со склада '+picked+' шт. Вернуть '+lo+' шт. Для упаковки оставить '+(picked-lo)+' шт.')
          : choose('Picked '+picked+' pieces. The return could be '+lo+'–'+hi+' pieces. Check which variant was cancelled before returning anything.', 'Взято '+picked+' шт. Возможный возврат от '+lo+' до '+hi+' шт. Сначала выясните, какой вариант отменили.');
      }
    } else if (panel.dataset.kind === 'fba') {
      const [sent,received,linked] = fields.map(f => f.valueAsNumber);
      const gap = sent - received;
      if (gap < 0 || linked > gap) {
        fields[gap<0?1:2].setAttribute('aria-invalid','true');
        msg = gap < 0 ? choose('Receipts exceed the units sent. Review the shipment and duplicate rows.', 'Принято больше, чем отправлено. Проверьте номер поставки и дубли строк.')
          : choose('Linked units exceed the gap. Check duplicate evidence and reversals before closing this line.', 'Подтверждённых единиц больше, чем недостающих. Проверьте дубли и отмены возмещений.');
      } else {
        msg = choose('Gap '+gap+' units. Documented '+linked+'. Still to explain '+(gap-linked)+'.', 'Недостача '+gap+' шт. Объяснено '+linked+' шт. Осталось проверить '+(gap-linked)+' шт.');
      }
    } else {
      const [old,match,path] = fields.map(x => x.value);
      if (old === 'external') msg = choose('External URL can lead to a different site. Add the actual old product path by ID or SKU before matching.', 'External URL может вести на чужой сайт. Добавьте фактический адрес старой карточки по ID или SKU.');
      else if (old === 'missing') msg = choose('Export or recover the original product paths while the old store is available. Keep the parent URL for each variant.', 'Пока работает старый магазин, сохраните адреса карточек. Для каждого варианта укажите адрес родительского товара.');
      else if (match !== 'one') msg = choose('Hold this URL. Check missing variants and split destinations. Do not pick the first colour by default.', 'Отложите этот адрес. Проверьте пропущенные варианты и разные страницы назначения. Не выбирайте первый цвет автоматически.');
      else if (path !== 'broken') msg = choose('Test the old path on Shopify. If it still loads a valid page, a Shopify URL redirect will not take effect.', 'Проверьте старый путь на Shopify. Пока он открывает действующую страницу, перенаправление Shopify не сработает.');
      else msg = choose('Candidate for review. Check the target product and existing redirect rules, then test one row before importing a batch.', 'Кандидат на проверку. Сверьте целевой товар и существующие правила. Перед массовым импортом проверьте одну строку.');
    }
    out.textContent = msg;
  }
  panel.addEventListener('input',update);
  panel.addEventListener('change',update);
  panel.querySelector('button').addEventListener('click',() => {
    for (const f of fields) f.value = f.dataset.start;
    update();
  });
  update();
  panel.querySelector('.check-fields').hidden = false;
})();
