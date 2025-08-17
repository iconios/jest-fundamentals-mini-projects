export const ReverseOp = (entry?: string): string => {
    if (!entry?.length) throw new Error('Cannot reverse an empty string');
    return entry.split('').reverse().join('')
}


/*
#Plan: 
- Get the string
- Split the string
- Make the first letter of each splitted string capital
- Re-constuct each string back
*/
export const CapitalizeOp = (entry?: string): string => {

    if (!entry?.length) throw new Error('Cannot capitalize an empty string');

    // Split the string received
    const splittedString = entry.split(' ')

    // Make the first letter of each splitted string capital
    let reconstructedString = ''

    for (let item of splittedString) {
        let firstCharacter = item[0].toUpperCase();

        // Reconstruct the string with the capital first letter
        for (let j = 1; j < item.length; j++) {
            firstCharacter += j !== item.length-1 ? item[j] : item[j] + ' '
        }

        reconstructedString += firstCharacter
    }
    
    return String(reconstructedString);
}

export const SubStringChecks = (entry?: string): boolean => {
    const seedData = 'To God be the Glory. Great things He has done. So love he the world'
    if (!entry?.length) throw new Error('Empty search-data')
    
    if (entry && seedData.includes(entry)) {
        return true
    }

    return false
}