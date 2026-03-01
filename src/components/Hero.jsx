import './Hero.scss';

export const Hero = (props, { slots }) => {
    return <div class="hero">
        {slots.default?.()}
    </div>
}