import { useParams } from 'react-router-dom';

export default function Product() {
    // Recebendo/Pegando 'id' do hook 'useParams'
    const { id } = useParams();

    return (
        <div>
            <h2>Detalhes do Produto</h2>
            <span>
                Meu produto é: {id}
            </span>
        </div>
    )
}