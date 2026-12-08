/**
 * 1. Типизация функции getPersons
 */
export function getPersons(): Array<{
    name: string;
    age: number;
    gender: 'male' | 'female';
}>;

/**
 * 2. Типизация функции personToString
 */
export function personToString(person: {
    name: string;
    age: number;
    gender: 'male' | 'female';
    company?: string; // Знак ? означает, что свойство необязательное
}): string;
