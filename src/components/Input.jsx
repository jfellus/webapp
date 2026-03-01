import './Input.scss'

export function Input({
    left,
    right,
    placeholder,
}) {
    return <div class="input">
        {left && <div class="left">{left}</div>}
        <input type="text" placeholder={placeholder}
            onFocus={e => e.target.parentElement.classList.add("focus")}
            onBlur={e => e.target.parentElement.classList.remove("focus")}
        />
        {right && <div class="right">{right}</div>}
    </div>
}