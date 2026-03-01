import './KeyShortcut.scss'

export const KeyShortcut = (text) => {
    return <span class="key-shortcut">{text?.split("+")?.map((key, i, { length }) => <>
        <span>{key}</span>
        {i < length - 1 && "+"}
    </>
    )}</span>
}