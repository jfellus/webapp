import './ToolButton.scss'

export const ToolButton = ({
    icon,
    decoration = null,
    onClick = null,
    ...props
}) => {
    return <>
        <button {...props} class="toolbutton" onClick={onClick}>
            {icon}
            {decoration && <div class="decoration">{decoration}</div>}
        </button>
    </>
}