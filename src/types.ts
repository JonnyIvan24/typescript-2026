type StringOrNumber = number | string

function printObject(obj:string | number) {
    console.log(obj)
}

printObject('hola')
printObject(1)

function suma(a: StringOrNumber, b: StringOrNumber) {
    if (typeof a === 'string') {
        console.log(a + b)
    }
    
    if (typeof a === 'number' && typeof b === 'number') {
        console.log(a - b)
    }
    
}
