import { defineComponent } from 'vue'
import './Toolbar.scss'

export const Toolbar = defineComponent({
    setup(props, { slots }) {
        return () => (
            <div class="toolbar">
                {slots.default?.()}
            </div>
        )
    }
})