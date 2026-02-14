
import { LocalStorageRepository } from './storage.js';
import { EntryValidator } from './validator.js';
import { UIRenderer } from './ui.js';
import { AppController } from './controller.js';

const selectors = {
    list: document.getElementById('guest-list'),
    name: document.getElementById('nameInput'),
    learn: document.getElementById('learnInput'),
    btn: document.getElementById('signBtn')
};

const repo = new LocalStorageRepository();
const validator = new EntryValidator();
const ui = new UIRenderer({ listEl: selectors.list, nameEl: selectors.name, learnEl: selectors.learn, buttonEl: selectors.btn });
const controller = new AppController({ repo, validator, ui });

document.addEventListener('DOMContentLoaded', () => controller.start());
