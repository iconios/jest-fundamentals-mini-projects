import { describe, expect, test } from "@jest/globals";
import { AddOp } from "../src/addOp";
import { SubtractOp } from "../src/subtractOp";
import { DivisionOp } from "../src/divisionOp";
import { MultiplicationOp } from "../src/multiplicationOp";

describe('calculator test', 
    () => {
        test('test addition op', 
            () => {
                expect(AddOp(1, 2)).toBe(3);
                expect(AddOp(-1, 3)).toBe(2);
                expect(AddOp(0, 1)).toBe(1);
            }
        )

        test('test subtraction op',
            () => {
                expect(SubtractOp(1,2)).toBe(-1);
                expect(SubtractOp(-1,3)).toBe(-4)
                expect(SubtractOp(0, 1)).toBe(-1)
            }
        )

        test('test division op',
            () => {
                expect(DivisionOp(1, 2)).toBe(0.5)
                expect(DivisionOp(-1, 3)).toBeCloseTo(-0.33)
                expect(DivisionOp(0, 1)).toBe(0)
                expect(() => DivisionOp(1, 0)).toThrow(Error)
            }
        )

        test('test multiplication op',
            () => {
                expect(MultiplicationOp(1, 2)).toBe(2);
                expect(MultiplicationOp(-1, 3)).toBe(-3);
                expect(MultiplicationOp(0, 1)).toBe(0)
            }
        )
    }
)