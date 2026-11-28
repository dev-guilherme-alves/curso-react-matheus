import { FaFacebook, FaInstagram } from 'react-icons/fa'

import styles from './Footer.module.css'

function Footer() {
    return (
    <footer>
        <ul className={styles.social_List}>
            <li>
                <FaFacebook />
            </li>
            <li>
                <FaInstagram />
            </li>
            <li>
                <FaLinkedin />
            </li>
        </ul>
        <p>Nosso Rodape</p>
    </footer>
    )
}

export default Footer