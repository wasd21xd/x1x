import './header.css';
import back from '../../img/Desktop-1.png';

const Header = () => {
    return (
        <header className="header">
            <div className="header__container">
                <img className='img' src={back} alt="animated rotating background" />
                <p className="header__text">
                    Welcome to <span className='header__text--bold'>BRAXin</span>
                </p>
            </div>
        </header>
    );
};

export default Header;
