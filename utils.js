export function add(a, b) {
    return a + b;
}

export function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export const APP_VERSION = "1.0.0":

export default function foramtCurrency(amount) {
    return `$${amount.toLocalString()}.00`
}