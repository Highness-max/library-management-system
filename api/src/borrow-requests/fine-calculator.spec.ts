import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when returned on time', () => {
    const due = new Date('2026-01-10T10:00:00Z');
    const returned = new Date('2026-01-10T10:00:00Z'); // Exactly on time
    expect(calculateFine(due, returned)).toBe(0);
  });

  it('returns 0 when returned early', () => {
    const due = new Date('2026-01-10T10:00:00Z');
    const returned = new Date('2026-01-08T10:00:00Z');
    expect(calculateFine(due, returned)).toBe(0);
  });

  it('charges for each day late', () => {
    const due = new Date('2026-01-10T10:00:00Z');
    const returned = new Date('2026-01-13T10:00:00Z');
    expect(calculateFine(due, returned)).toBe(30);
  });

  it('charges for partial days late (rounds up)', () => {
    const due = new Date('2026-01-10T10:00:00Z');
    const returned = new Date('2026-01-11T12:00:00Z');
    expect(calculateFine(due, returned)).toBe(20);
  });
});