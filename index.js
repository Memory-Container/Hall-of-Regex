const count = (str, exp = /[d|D]/mg) => {
  return ((str || '').match(exp) || []).length
}
const scot = (str) => {
    return str.replaceAll(/[u|o|a|i]/mgi, 'e').toUpperCase()
}
const owo = (str) => {
    return str.replaceAll('i', 'wi').replaceAll('e', 'we') + ' owo'
}
const slug = (str) => {
    return str.match(/([^\/]+)?$/, '')
}
const letter = (str) => {
    return str.replaceAll(/[^a-zA-Z]/mg, '')
}
const time = (str) => {
    return str.match(/\b(\d{2}:\d{2})\b/mg)
}
const even = (str) => {
    return /^\d*[02468]$/.test(str)
}
const zip = (str) => {
    return /^[\d]{5}$/g.test(str)
}
const file = (str) => {
    return /\.(jsx|js)$/g.test(str)
}
const decimal = (str) => {
    return str.match(/[\d]{0,}\./g,'') == null ? 0 : str.replace(/[\d]{0,}\./g,'').length
}
const sort = (str) => {
    return str.match(/[A-Z]/g).join('') + str.match(/[a-z]/g).join('')
}
const pin = (str) => {
    return /^[\d]{4}$|^[\d]{6}$/gm.test(str)
}
const product = (str) => {
    return str.match(/[a-z]+|[\d]+/gmi)
}
const variable = (str) => {
    return /^[a-z]\w*$/i.test(str)
}
const hex = (str) => {
    return /[#]([\dA-F]{6}|[\da-f]{6})/.test(str)
}
const space = (str) => {
    return str.match(/[A-Z]+[a-z]+/g).join(' ')
}
const vowels = (str) => {
    return str.match(/[aeiou]/ig).length
}
const bomb = (str) => {
    return /bomb/ig.test(str) == true ? 'Duck!!!' : 'There is no bomb, relax.'
}
const remove = (str) => {
    return str.replaceAll(/[a|e|i|o|u]/ig, '')
}
const presence = (str) => {
    return str.match(/[a|e|i|o|u]/i).index
}
const haq = (str) => {
    return [str.match(/#/g)?.length || 0, str.match(/\+/g)?.length || 0]
}
const bin = (str) => {
    return str.replaceAll(/[a-m]/ig, '0').replaceAll(/[n-z]/ig, '1')
}
const cap = (str) => {
    return str.replaceAll(/\b[a-z]/g, (x) => {return x.toUpperCase()})
}
const abc = (str) => {
    return str.match(/[abc]+/g) == null ? null : str.replaceAll(/[abc]+/g, '')
}
const dash = (str) => {
    return str.replaceAll(/[aeiou]/g, (x) => {return '-'+x+'-'})
}
const arr = ['a', 'e', 'i', 'o', 'u'];
const replace = (str) => {
    return str.replaceAll(/[aeiou]/ig, (x) => {return arr.indexOf(x) + 1})
}
const lam = (str) => {
    return JSON.stringify({ 'LETTERS': (str.match(/[a-z]/ig) || []).length, 'DIGITS': (str.match(/[0-9]/ig) || []).length})
}
const ly = (str) => {
    return (str.match(/[a-z]+(ly)/gi) || []).length
}
const lowercase = (str) => {
    return /^[a-z\s]+$/g.test(str)
}
const limit = (str) => {
    return /^[a-zA-Z ]+$|^[0-9 ]+$/g.test(str)
}
let container = document.getElementsByClassName('container')[0]
for (let i = 1; i < 31; i++) {
    container.innerHTML += `
            <div class='testChamber'>
                <p>Test ${i}</p>
    
                <input class='input' oninput='regex(${i})'>
                <div class='result'>
                    &nbsp;
                </div>
            </div>
    `
}
function regex(id) {
    let result = document.getElementsByClassName('result')[id-1],
        input = document.getElementsByClassName('input')[id-1].value
    switch(id) {
        case 1: result.textContent = count(input); break;case 2: result.textContent = scot(input); break;case 3: result.textContent = owo(input); break;case 4: result.textContent = slug(input); break;case 5: result.textContent = letter(input); break;case 6: result.textContent = time(input); break;case 7: result.textContent = even(input); break;case 8: result.textContent = zip(input); break;case 9: result.textContent = file(input); break;case 10: result.textContent = decimal(input); break;case 11: result.textContent = sort(input); break;case 12: result.textContent = pin(input); break;case 13: result.textContent = product(input); break;case 14: result.textContent = variable(input); break;case 15: result.textContent = hex(input); break;case 16: result.textContent = space(input); break;case 17: result.textContent = vowels(input); break;case 18: result.textContent = bomb(input); break;case 19: result.textContent = remove(input); break;case 20: result.textContent = presence(input); break;case 21: result.textContent = haq(input); break;case 22: result.textContent = bin(input); break;case 23: result.textContent = cap(input); break;case 24: result.textContent = abc(input); break;case 25: result.textContent = dash(input); break;case 26: result.textContent = arr(input); break;case 27: result.textContent = replace(input); break;case 28: result.textContent = lam(input); break;case 29: result.textContent = ly(input); break;case 30: result.textContent = lowercase(input); break;
    }
}
let test = [
    "count",
    "scot",
    "owo",
    "slug",
    "letter",
    "time",
    "even",
    "zip",
    "file",
    "decimal",
    "sort",
    "pin",
    "product",
    "variable",
    "hex",
    "space",
    "vowels",
    "bomb",
    "remove",
    "presence",
    "haq",
    "bin",
    "cap",
    "abc",
    "dash",
    "arr",
    "replace",
    "lam",
    "ly",
    "lowercase",
    "limit"
]
let result123 = ''
let init = () => {
    for (let i = 1; i < 31; i++) {
        result123 += `case ${i}: result.textContent = ${test[i-1]}(input); break;`
    }
}