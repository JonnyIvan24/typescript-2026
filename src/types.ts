function printObject(obj:string | number) {
    console.log(obj)
}

printObject('hola')
printObject(1)

function suma(a: number | string, b: number | string) {
    if (typeof a === 'string') {
        console.log(a + b)
    }
    
    if (typeof a === 'number' && typeof b === 'number') {
        console.log(a - b)
    }
    
}
