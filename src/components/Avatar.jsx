import './Avatar.scss';

export const Avatar = ({ img, name }) => {
    const initials = name?.split(' ').map(s => s[0]).join('').toUpperCase();
    const { bg, fg } = generateAvatarColors(name);
    return (
        <div class="avatar">
            {img ? <img src={img} /> : <div class="initials" style={{ backgroundColor: bg, color: fg }}>{initials}</div>}
        </div>
    )
}

export function generateAvatarColors(name) {
    if (!name) {
        const hue = Math.floor(Math.random() * 360);
        return {
            bg: `hsl(${hue}, 60%, 75%)`,
            fg: '#1a1a1a'
        };
    }

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    const hue = Math.abs(hash) % 360;
    const saturation = 60;
    const lightness = 72;
    const bg = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    const fg = lightness > 65 ? '#4b4d4e' : '#ffffff';
    return { bg, fg };
}