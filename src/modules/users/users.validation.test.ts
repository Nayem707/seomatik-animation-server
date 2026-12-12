import assert from 'node:assert/strict';
import test from 'node:test';
import { addressSchema } from './users.validation';

test('accepts and preserves Bangla address district and area values', () => {
  const banglaCity = 'কিশোরগঞ্জ';
  const banglaArea = 'ইটনা';
  const result = addressSchema.safeParse({
    body: {
      fullName: 'Test User',
      phone: '01712345678',
      country: 'বাংলাদেশ',
      city: banglaCity,
      area: banglaArea,
      street: 'পরীক্ষা সড়ক',
    },
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.body.city, banglaCity);
    assert.equal(result.data.body.area, banglaArea);
  }
});
