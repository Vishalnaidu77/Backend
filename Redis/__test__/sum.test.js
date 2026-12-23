import { sum, discount } from '../utils.js'

describe('sum', () => {
    test('adds 1 + 2 to equal 3', () => {
        expect(sum(1, 2)).toBe(3);
    })

    test('adds 4 + 3 to equal 7', () => {
        expect(sum(4, 3)).toBe(7);
    })
})

describe('discount', () => {
    test('calculates 10% discount on 100', () => {
        expect(discount(100, 10)).toBe(90);
    })

    test('calculates 25% discount on 200', () => {
        expect(discount(200, 25)).toBe(150);
    })

    // test('throw if discount is above 100%', () => {
    //     expect(() => discount(100, 110)).toThrow('Discount percentage cannot be above 100%');
    // });
})