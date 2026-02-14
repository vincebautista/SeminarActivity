export class AppController {
    constructor({ repo, validator, ui }) {
        this.repo = repo;
        this.validator = validator;
        this.ui = ui;
    }

    start() {
        const entries = this.repo.load();
        this.ui.loadList(entries);
        this.ui.bindAdd(this.handleAdd.bind(this));
    }

    handleAdd(entry) {
        const { valid, errors } = this.validator.validate(entry);
        if (!valid) {
            this.ui.showErrors(errors);
            return;
        }
        this.repo.add(entry);
        this.ui.renderEntry(entry);
        this.ui.clearForm();
    }
}
