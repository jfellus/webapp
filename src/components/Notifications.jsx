import { defineComponent } from 'vue'
import './Notifications.scss'

export const Notifications = defineComponent({
    setup(props) {
        return () => (
            <ul class="dropdown notifications">
                <li class='separator'>Notifications</li>
                <li>Coucou</li>
                <li>Coucou</li>
                <li>Coucou</li>
                <li>Coucou</li>
            </ul>
        )
    }
})