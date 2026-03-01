import { h, render } from 'vue'
import tippy, { delegate, hideAll } from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import 'tippy.js/themes/light-border.css';
import { defineComponent, ref, watch } from "vue";
import { UI } from "../main";
import "./ContextMenu.scss";


// Make data-tooltip attribute always show a tippy tooltip
delegate('body', {
    target: '[data-tooltip]',
    theme: 'light-border',
    placement: 'bottom',
    content(reference) {
        return reference.getAttribute('data-tooltip');
    },
    delay: [500, 0],
    interactive: true,
    appendTo: document.body,
})
// document.body.addEventListener('click', () => UI.contextMenu = null);

setTimeout(() => {
    watch(() => UI.contextMenu, () => {
        if (!UI.contextMenu?.anchor) return hideAll();
        const { component, anchor } = UI.contextMenu;
        const el = document.createElement('div');
        render(h(() => component), el)
        tippy(anchor, {
            content: el,
            trigger: 'manual',
            interactive: true,
            placement: 'bottom',
            theme: 'light-border',
            appendTo: document.body,
            showOnCreate: true,
        })
    })
}, 100)

export function openContextMenu(component, anchor = null) {
    if (!component) return UI.contextMenu = null;
    UI.contextMenu = {
        component,
        anchor,
    }
}

export function closeContextMenu() {
    UI.contextMenu = null;
}