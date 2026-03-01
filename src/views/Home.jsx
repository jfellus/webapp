import { Button } from "../components/Button"
import { Dropdown } from "../components/Dropdown"
import { Hero } from "../components/Hero"

export const Home = {
    setup() {
        return () => <article>
            <h1>
                CVE-2018-50688
            </h1>
            <h2 class='gradient'>Pre-auth Remote Code Execution in React Server-Side Rendering</h2>
            <p data-tooltip="This is a tooltip for the paragraph">Youpi c'est super on s'amuse bien</p>
            <h3>Summary</h3>
            <p>
                An Authentication Bypass Using an Alternate Path or Channel vulnerability [CWE-288] in FortiOS, FortiManager, FortiAnalyzer, FortiProxy, FortiSwitchManager, FortiWeb may allow an attacker with a FortiCloud account and a registered device to log into other devices registered to other accounts, if FortiCloud SSO authentication is enabled on those devices.
                Please note that the FortiCloud SSO login feature is not enabled in default factory settings. However, when an administrator registers the device to FortiCare from the device's GUI, unless the administrator disables the toggle switch "Allow administrative login using FortiCloud SSO" in the registration page, FortiCloud SSO login is enabled upon registration.
                This vulnerability was found being exploited in the wild by two malicious FortiCloud accounts, which were locked out on 2026-01-22. In order to protect its customers from further exploit, Fortinet disabled FortiCloud SSO on FortiCloud side on 2026-01-26. It was re-enabled on 2026-01-27 and no longer supports login from devices running vulnerable versions. Consequently, customers must upgrade to the latest versions listed below for the FortiCloud SSO authentication to function.
                FortiManager Cloud, FortiAnalyzer Cloud, FortiGate Cloud are NOT impacted.
            </p>
            <p>
                Setups with Custom IdP for SSO instead of FortiCloud are not impacted (including setups using FortiAuthenticator as the Custom IdP)
            </p>
            <Hero>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Hero>
            <Button>Click me</Button>
            <Button secondary>Click me</Button>
            <Button outlined>Click me</Button>
            <Button secondary outlined>Click me</Button>
            <Dropdown button="Menu" items={[
                { title: 'Item 1', icon: 'home', route: '/' },
                { title: 'Item 2', icon: 'info', route: '/about' },
            ]} />
        </article>
    }
}
