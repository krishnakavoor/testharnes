import { getName, getEmail, getSSN, getAddress, getPhone, getPerson } from '../src/utils/fakeData';

describe('Fake data utilities', () => {
  it('generates name and email as strings', async () => {
    const name = await getName();
    const email = await getEmail();

    expect(typeof name).toBe('string');
    expect(name.length).toBeGreaterThan(0);

    expect(typeof email).toBe('string');
    expect(email).toContain('@');
  });

  it('generates SSN in correct format', async () => {
    const ssn = await getSSN();
    expect(typeof ssn).toBe('string');
    expect(ssn).toMatch(/^\d{3}-\d{2}-\d{4}$/);
  });

  it('generates an address object with expected fields', async () => {
    const addr = await getAddress();
    expect(addr).toHaveProperty('street');
    expect(addr).toHaveProperty('city');
    expect(addr).toHaveProperty('state');
    expect(addr).toHaveProperty('zip');
    expect(addr).toHaveProperty('country');
  });

  it('generates phone as string', async () => {
    const phone = await getPhone();
    expect(typeof phone).toBe('string');
    expect(phone.length).toBeGreaterThan(0);
  });

  it('getPerson returns a complete object', async () => {
    const p = await getPerson();
    expect(p).toHaveProperty('name');
    expect(p).toHaveProperty('email');
    expect(p).toHaveProperty('ssn');
    expect(p).toHaveProperty('address');
    expect(p).toHaveProperty('phone');

    expect(typeof p.name).toBe('string');
    expect(typeof p.email).toBe('string');
    expect(typeof p.ssn).toBe('string');
    expect(p.ssn).toMatch(/^\d{3}-\d{2}-\d{4}$/);
  });
});
