export class UIRenderer {
    constructor({ listEl, nameEl, learnEl, buttonEl }) {
        this.listEl = listEl;
        this.nameEl = nameEl;
        this.learnEl = learnEl;
        this.buttonEl = buttonEl;
    }

    bindAdd(handler) {
        this.buttonEl.addEventListener('click', () => {
            const entry = { name: this.nameEl.value.trim(), learn: this.learnEl.value.trim() };
            handler(entry);
        });
    }

    renderEntry(entry) {
        const li = document.createElement('li');
        li.className = 'guest-entry';
        li.innerHTML = `<div class="guest-info"><strong>${this.escape(entry.name)}</strong><span>Learned: ${this.escape(entry.learn)}</span></div>`;
        this.listEl.appendChild(li);
    }

    loadList(entries) {
        this.listEl.innerHTML = '';
        entries.forEach(e => this.renderEntry(e));
    }

    clearForm() {
        this.nameEl.value = '';
        this.learnEl.value = '';
    }

    showErrors(errors) {
        alert(errors.join('\n'));
    }

    escape(str) {
        return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
    }
}
