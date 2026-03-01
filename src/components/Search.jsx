import { defineComponent } from "vue"
import "./Search.scss"
import { Input } from "./Input"
import { ICON } from "../icons"
import { KeyShortcut } from "./KeyShortcut"

export const Search = defineComponent({
    setup(props) {
        return () => <Input
            // @ts-ignore
            class="search"

            placeholder="Search or type a command"
            left={ICON("search")}
            right={KeyShortcut("CTRL+K")}
        />
    }
})