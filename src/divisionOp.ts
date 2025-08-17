export const DivisionOp = (a: number, b: number) => {
    if (b == 0) throw new Error('denominator cannot be zero') 

    return a / b;
}