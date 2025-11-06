import styles from './Footer.module.css'
import instaLogo from '../../assets/ic-instagram.svg'
import whatsAppLogo from '../../assets/ic-whatsapp.svg'
import { Link } from 'react-router-dom'
export const Footer = () => {
  return (
    <footer className="container">
      <div className={styles.footer}>
        <h1>Contact</h1>
        <div className={styles.contacts}>
          <div className={styles.contacts_left}>
            <div className={styles.contacts_item}>
              <span>Phone</span>
              <br />
              <p>+49 30 915-88492</p>
            </div>
            <div className={styles.contacts_item}>
              <span>Address</span>
              <br />
              <p>Wallstraẞe 9-13, 10179 Berlin, Deutschland</p>
            </div>
          </div>

          <div className={styles.contacts_right}>
            <div className={styles.contacts_item}>
              <span>Socials</span>
              <br />
              <p>
                <Link to="https://www.instagram.com/">
                  <img src={instaLogo} alt="instaLogo" />
                </Link>
                <Link to="https://www.whatsapp.com/">
                  <img src={whatsAppLogo} alt="whatsAppLogo" />
                </Link>
              </p>
            </div>
            <div className={styles.contacts_item}>
              <span>Working Hours</span>
              <br />
              <p>24 hours a day</p>
            </div>
          </div>
        </div>

        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.231626731088!2d13.401903675357234!3d52.51114713688653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84e27db4748a5%3A0x1d538c01013c2c7!2sWallstra%C3%9Fe%209-13%2C%2010179%20Berlin!5e0!3m2!1sru!2sde!4v1761408566708!5m2!1sru!2sde"
            width="100%"
            height="200"
            style={{ border: 0, borderRadius: '8px' }}
            allowFullScreen=""
            loading="lazy"
            title="map"
          ></iframe>
        </div>
      </div>
    </footer>
  )
}
