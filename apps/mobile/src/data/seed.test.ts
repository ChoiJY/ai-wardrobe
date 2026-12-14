import { initialOwned, products } from './seed';
describe('wardrobe seed data', () => {
  it('keeps catalog products separate from owned garments', () => {
    expect(initialOwned.length).toBeGreaterThan(0);
    expect(initialOwned.every(item => products.some(product => product.id === item.productId))).toBe(true);
    expect(initialOwned.every(item => !('brand' in item))).toBe(true);
  });
  it('does not fabricate measurements for sample products', () => {
    expect(products.every(product => product.measurements === undefined)).toBe(true);
  });
  it('retains the provided fit observations', () => {
    expect(initialOwned.find(item => item.id === 'own-lvc47501')?.feedback.areas?.허벅지).toBe('타이트');
    expect(initialOwned.find(item => item.id === 'own-orslow')?.feedback.note).toContain('만족');
  });
});
