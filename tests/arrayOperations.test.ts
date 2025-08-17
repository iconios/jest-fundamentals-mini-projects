import { describe } from "@jest/globals";
import { FilterOp, FindOp } from "../src/arrayOp";

describe('array operations test',
    () => {
        test('array filter test',
            () => {
                expect(() => FilterOp()).toThrow(Error);
                expect(FilterOp('Love')).toContain('Love')
                expect(FilterOp('Gain')).toEqual([])
            }
        )

        test('array find test',
            () => {
                expect(() => FindOp()).toThrow(Error);
                expect(FindOp('Hope')).toContain('Hope')
                expect(FindOp('Gain')).toBeUndefined()
            }
        )
    }
)