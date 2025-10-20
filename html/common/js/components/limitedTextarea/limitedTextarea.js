import { TEXTAREA_SELECTOR } from './constants.js';
export function limitedTextarea() {
	document.addEventListener('input', (event) => {
        const textarea = event.target.closest(TEXTAREA_SELECTOR);
        if (textarea) {
            const wrapper = textarea.closest('div');
            const counting = wrapper.querySelector('.counting b');
            const maxLength = parseInt(textarea.getAttribute('maxlength'), 10);
            const currentLength = textarea.value.length;
            counting.textContent = `${currentLength}`;
        }
    });

}