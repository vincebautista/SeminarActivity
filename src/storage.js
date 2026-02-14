export class LocalStorageRepository {
    constructor(key = 'guestbook_entries') {
        this.key = key;
    }

    load() {
        const raw = localStorage.getItem(this.key);
        return raw ? JSON.parse(raw) : [];
    }

    add(entry) {
        const entries = this.load();
        entries.push(entry);
        localStorage.setItem(this.key, JSON.stringify(entries));
    }

    saveAll(entries) {
        localStorage.setItem(this.key, JSON.stringify(entries));
    }
}
