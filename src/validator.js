export class EntryValidator {
    validate(entry) {
        const errors = [];
        if (!entry.name || entry.name.trim() === '') errors.push('Name is required');
        if (!entry.learn || entry.learn.trim() === '') errors.push('Learned field is required');
        return { valid: errors.length === 0, errors };
    }
}
