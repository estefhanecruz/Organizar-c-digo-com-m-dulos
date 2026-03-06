export function sum(...numbers: number[]): number {
	let result = 0;
	numbers.forEach((n) => (result += n));
	return result;
}
export function multiply(...numbers: number[]): number {
	let result = 1;
	numbers.forEach((n) => (result *= n));
	return result;
}
