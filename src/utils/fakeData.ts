// Lightweight synchronous fake data generators (no external deps)
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const sample = <T,>(arr: T[]) => arr[randomInt(0, arr.length - 1)];

const firstNames = ['Alex', 'Jamie', 'Taylor', 'Jordan', 'Morgan', 'Casey', 'Riley', 'Cameron', 'Drew', 'Avery'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson'];
const streets = ['Main St', 'Oak Ave', 'Pine Rd', 'Maple Dr', 'Cedar Ln', 'Elm St'];
const cities = ['Springfield', 'Riverton', 'Fairview', 'Greenville', 'Franklin'];
const states = ['CA', 'NY', 'TX', 'FL', 'IL'];
const domains = ['example.com', 'test.com', 'mail.com', 'demo.org'];

export const getName = (): string => `${sample(firstNames)} ${sample(lastNames)}`;

export const getEmail = (): string => {
  const name = getName().toLowerCase().replace(/[^a-z]/g, '.');
  return `${name.split(' ').join('.')}@${sample(domains)}`;
};

export const getSSN = (): string => {
  const s = String(randomInt(100000000, 999999999));
  return `${s.slice(0, 3)}-${s.slice(3, 5)}-${s.slice(5)}`;
};

export const getAddress = (): { street: string; city: string; state: string; zip: string; country: string } => {
  return {
    street: `${randomInt(100, 9999)} ${sample(streets)}`,
    city: sample(cities),
    state: sample(states),
    zip: String(randomInt(10000, 99999)),
    country: 'United States'
  };
};

export const getPhone = (): string => {
  return `${randomInt(100, 999)}-${randomInt(100, 999)}-${randomInt(1000, 9999)}`;
};

export const getPerson = () => ({
  name: getName(),
  email: getEmail(),
  ssn: getSSN(),
  address: getAddress(),
  phone: getPhone()
});
