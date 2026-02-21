"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPerson = exports.getPhone = exports.getAddress = exports.getSSN = exports.getEmail = exports.getName = void 0;
// Lightweight synchronous fake data generators (no external deps)
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const sample = (arr) => arr[randomInt(0, arr.length - 1)];
const firstNames = ['Alex', 'Jamie', 'Taylor', 'Jordan', 'Morgan', 'Casey', 'Riley', 'Cameron', 'Drew', 'Avery'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson'];
const streets = ['Main St', 'Oak Ave', 'Pine Rd', 'Maple Dr', 'Cedar Ln', 'Elm St'];
const cities = ['Springfield', 'Riverton', 'Fairview', 'Greenville', 'Franklin'];
const states = ['CA', 'NY', 'TX', 'FL', 'IL'];
const domains = ['example.com', 'test.com', 'mail.com', 'demo.org'];
const getName = () => `${sample(firstNames)} ${sample(lastNames)}`;
exports.getName = getName;
const getEmail = () => {
    const name = (0, exports.getName)().toLowerCase().replace(/[^a-z]/g, '.');
    return `${name.split(' ').join('.')}@${sample(domains)}`;
};
exports.getEmail = getEmail;
const getSSN = () => {
    const s = String(randomInt(100000000, 999999999));
    return `${s.slice(0, 3)}-${s.slice(3, 5)}-${s.slice(5)}`;
};
exports.getSSN = getSSN;
const getAddress = () => {
    return {
        street: `${randomInt(100, 9999)} ${sample(streets)}`,
        city: sample(cities),
        state: sample(states),
        zip: String(randomInt(10000, 99999)),
        country: 'United States'
    };
};
exports.getAddress = getAddress;
const getPhone = () => {
    return `${randomInt(100, 999)}-${randomInt(100, 999)}-${randomInt(1000, 9999)}`;
};
exports.getPhone = getPhone;
const getPerson = () => ({
    name: (0, exports.getName)(),
    email: (0, exports.getEmail)(),
    ssn: (0, exports.getSSN)(),
    address: (0, exports.getAddress)(),
    phone: (0, exports.getPhone)()
});
exports.getPerson = getPerson;
//# sourceMappingURL=fakeData.js.map