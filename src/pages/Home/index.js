import { Link } from 'react-router-dom';

export default function Home(){
    return (
        <div>
            HOME<br /><br /><br />
            <Link to="/product/projetores">Acessar projetores</Link>
        </div>
    );
}