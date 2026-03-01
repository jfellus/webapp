import './Button.scss'

export const Button = (props, { slots }) => {
    return <button class='button'
        // @ts-ignore
        class={{ secondary: props.secondary, outlined: props.outlined }}>
        {slots.default?.()}
    </button>
}