import './assets/main.scss'
import './assets/hero.scss'
import { Dashboard } from "./components/Dashboard"
import { Toasts } from './components/Toasts'
import { UI } from './main'

export const App = {
    setup() {
        return () => <>
            <Dashboard />
            {!!UI.toasts?.length && <Toasts />}
        </>
    }
}