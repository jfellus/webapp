import { defineComponent, reactive } from "vue"
import { ICON } from "../icons"
import './MainMenu.scss'
import { RouterLink } from "vue-router"
import { ROUTER } from "../main"

export const MainMenu = defineComponent({
    props: ["items"],
    setup(props) {
        const data = reactive({
            items: props.items
        })

        function isActive(item) {
            if (!item.route) return false;
            if (item.route === "/") return ROUTER.currentRoute?.value?.path === "/";
            const itemPath = item.route.split('/').filter(Boolean)
            const currentPath = ROUTER.currentRoute?.value?.path.split('/').filter(Boolean).slice(0, itemPath.length)
            return currentPath.join('/') === itemPath.join('/')
        }

        return () => {
            let level = 0;
            let parent = null;
            return <nav class="mainmenu">
                <ul>
                    {data.items.map(item => {
                        if (item.level !== undefined) level = item.level;
                        if (level === 0) parent = null;
                        if (parent?.collapsed) return;

                        const li = <li
                            data-tooltip={item.title}
                            key={item.title}
                            class={{
                                separator: item.separator,
                                collapsable: item.collapsable,
                                [`level-${level}`]: true,
                                active: isActive(item)
                            }}
                            onClick={() => {
                                if (item.collapsable) item.collapsed = !item.collapsed
                            }}>
                            {item.separator || Item(item)}
                        </li>

                        if (item.collapsable) parent = item;
                        else if (item.collapsable === false) parent = null;
                        if (parent) level = 1;

                        return li;
                    })}
                </ul>
            </nav>
        }
    }
})

function Item(item) {
    return <RouterLink to={item.route || "#"} class={{ active: item.active }} onClick={e => !item.route && e.preventDefault()}>
        {item.icon ? ICON(item.icon) : <span />}
        <div>{item.title}</div>
        {!!item.collapsable && <span class="collapse-icon">{ICON(item.collapsed ? 'chevron_right' : 'expand_more')}</span>}
    </RouterLink>
}