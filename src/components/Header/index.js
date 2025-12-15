import { Link } from 'react-router-dom';

import './style.css';


export default function Header() {
    return (
        <header className="header">
            <span>LOGO</span>
            <div className="menu">
                <Link to="/">Home</Link>
                <Link to="/sobre">Sobre</Link>
                <Link to="/code">Code</Link>
            </div>
        </header>
    )
}