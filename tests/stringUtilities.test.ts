import { describe } from "@jest/globals";
import { CapitalizeOp, ReverseOp, SubStringChecks } from "../src/stringOp";

describe('String utilities test',
    () => {
        test('reverse string test',
            () => {
                expect(ReverseOp('hello')).toMatch('olleh');
                expect(ReverseOp('Adeolamide')).toMatch('edimaloedA');
                expect(() => ReverseOp()).toThrow(Error)
            }
        )

        test('capitalize string test',
            () => {
                expect(CapitalizeOp('hello world')).toMatch('Hello World')
                expect(CapitalizeOp('thank you lord jesus')).toMatch('Thank You Lord Jesus');
                expect(() => CapitalizeOp()).toThrow(Error)
            }
        )

        test('substring check test',
            () => {
                expect(SubStringChecks('God')).toBeTruthy()
                expect(() => SubStringChecks()).toThrow(Error)
                expect(SubStringChecks('Nigeria')).toBeFalsy()
            }
        )
    }
)