import { UI } from "../main"
import { Avatar } from "./Avatar"
import { Dropdown } from "./Dropdown"
import { ICON, IconMoon, IconSun } from "../icons"
import { MainMenu } from "./MainMenu"
import { Search } from "./Search"
import { ToolButton } from "./ToolButton"
import { Notifications } from "./Notifications"
import { RouterView } from "vue-router"
import { Toolbar } from "./Toolbar"
import { reactive } from "vue"
// @ts-ignore
import logo from '../assets/logo.svg'

import "./Dashboard.scss"
import { openContextMenu } from "./ContextMenu"

export const Dashboard = () => {
    const data = reactive({
        notifications: null,
    })

    return (
        <div class="dashboard">
            <div class="left-panel"
                // @ts-ignore
                class={{ collapsed: !UI.leftPanel }}>
                <img src={logo} class="logo" />
                <ToolButton class="toggle" icon={ICON("chevron_left")} onClick={() => UI.leftPanel = !UI.leftPanel} />
                <MainMenu items={[
                    { separator: 'Menu' },
                    { title: 'Home', icon: 'home', route: '/' },
                    { title: 'About', icon: 'info', route: '/about' },
                    { title: 'Contact', icon: 'contact', route: '/contact' },
                    { title: 'Settings', icon: 'settings', collapsable: true },
                    { title: 'Profile', icon: 'profile', route: '/profile' },
                    { title: 'Security', icon: 'security', route: '/security' },
                    { title: 'Notifications', icon: 'notification', route: '/notifications', level: 0 },
                    { separator: 'Other' },
                    { title: 'Help', icon: 'help', route: '/help' },
                    { title: 'Feedback', icon: 'feedback', route: '/feedback' }
                ]} />
            </div>
            <div class="wrapper">
                <header>
                    <Search />
                    <div class="spacer" />
                    <Toolbar>
                        <ToolButton icon={UI.dark ? IconSun : IconMoon} onClick={() => UI.dark = !UI.dark} />
                        <ToolButton icon={ICON("notifications")} onClick={(e) => openContextMenu(<Notifications />, e.target)} decoration={data.notifications} />
                        {!!UI.user && <Dropdown class="avatar-dropdown frameless" button={<>
                            <Avatar img={UI.user?.avatar} name={UI.user?.name} />
                            <div>{UI.user?.name}</div>
                        </>} items={() => [
                            { separator: "Account" },
                            { title: 'Profile', icon: <Avatar img={UI.user?.avatar} name={UI.user?.name} />, route: '/profile' },
                            { title: 'Settings', icon: 'settings', route: '/settings' },
                            { separator: "Other" },
                            { title: 'Logout', icon: 'logout', route: '/logout' },
                        ]}
                        >
                        </Dropdown>}
                    </Toolbar>
                </header>
                <main>
                    <RouterView />
                </main>
            </div>
        </div>
    )
}