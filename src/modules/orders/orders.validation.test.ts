import assert from 'node:assert/strict';
import test from 'node:test';
import { checkoutSchema } from './orders.validation';

test('accepts and preserves Bangla checkout location in shipCity payload', () => {
  const banglaLocation = 'ইটনা, কিশোরগঞ্জ';
  const result = checkoutSchema.safeParse({
    body: {
      items: [{ productId: 'product-id', quantity: 1 }],
      shipping: {
        fullName: 'Test User',
        phone: '01712345678',
        country: 'বাংলাদেশ',
        city: banglaLocation,
        street: 'পরীক্ষা সড়ক',
        deliveryArea: 'OUTSIDE_DHAKA',
      },
    },
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.body.shipping.city, banglaLocation);
  }
});
