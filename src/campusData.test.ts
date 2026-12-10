import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NURUL_HIJRAH_PROFILE,
  TOUR_LOCATIONS,
  buildPsbWhatsAppUrl,
  getTourLocationById,
} from './campusData';

test('contains all 4 authentic Kampung Dukuh tour locations with sub-hotspots', () => {
  assert.equal(TOUR_LOCATIONS.length, 4);
  assert.deepEqual(
    TOUR_LOCATIONS.map((loc) => loc.pinTitle),
    [
      'Asrama Santri',
      'Masjid & Majelis Kitab',
      'Gedung MTs / MA & Lab',
      'Pendopo & Lapangan Olahraga',
    ]
  );

  for (const loc of TOUR_LOCATIONS) {
    assert.match(loc.x, /^\d+(\.\d+)?%$/);
    assert.match(loc.y, /^\d+(\.\d+)?%$/);
    assert.equal(loc.highlights.length, 4);
    assert.equal(loc.subHotspots.length, 2);
    for (const sub of loc.subHotspots) {
      assert.ok(parseFloat(sub.y) <= 45, `${sub.id} y=${sub.y} must stay above detail card`);
    }
    assert.ok(loc.hoverSummary.length > 10);
  }
});

test('getTourLocationById returns matching location or falls back to first', () => {
  assert.equal(getTourLocationById('madrasah').dockLabel, 'Madrasah');
  assert.equal(getTourLocationById('lapangan').dockLabel, 'Lapangan');
  assert.equal(getTourLocationById('unknown').id, 'asrama');
});

test('profile and WhatsApp link encode official Nurul Hijrah contact details', () => {
  assert.equal(NURUL_HIJRAH_PROFILE.leader, 'K.H. Abu Hanifah Thoyyib');
  assert.equal(NURUL_HIJRAH_PROFILE.landline, '(021) 87780218');
  assert.equal(NURUL_HIJRAH_PROFILE.whatsappDigits, '6287875056695');
  const url = buildPsbWhatsAppUrl('0878-7505-6695', 'Ahmad Fauzan', 'MTs Nurul Hijrah');
  assert.ok(url.startsWith('https://wa.me/6287875056695?text='));
  assert.ok(url.includes(encodeURIComponent('Ahmad Fauzan')));
  assert.ok(url.includes(encodeURIComponent('MTs Nurul Hijrah')));
});
