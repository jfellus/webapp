import { defineComponent } from 'vue'
import './Dropdown.scss'
import { ICON } from '../icons'
import { Button } from './Button'
import { openContextMenu } from './ContextMenu'
import { ROUTER } from '../main'

export const Dropdown = defineComponent({
    props: ["button", "items"],
    setup(props, { slots }) {

        function open(e) {
            const items = typeof props.items === "function" ? props.items() : props.items;
            openContextMenu(<ul class="dropdown">
                {items.map(item => <li class="dropdown-item"
                    // @ts-ignore
                    class={{ separator: !!item.separator }}
                    onClick={() => {
                        if (item.route) ROUTER.push(item.route);
                        else if (item.onClick) item.onClick();
                    }}>
                    {item.icon && <span class="icon">{ICON(item.icon)}</span>}
                    {item.separator || item.title}
                </li>)}
            </ul>, e.target)
        }

        return () => <Button onClick={open}>
            {props.button}
            {ICON("arrow_drop_down")}
        </Button>
    }
})