const seedArray = [
        'Love',
        'Hope',
        'Peace',
        'Honour'
    ]

export const FilterOp = (entry?: string) => {
    if (!entry?.length) throw new Error('Empty filter data')
    return seedArray.filter((item) => entry === item )
}

export const FindOp = (entry?: string) => {
    if (!entry?.length) throw new Error('Empty find data')
    return seedArray.find((item) => item === entry)
}