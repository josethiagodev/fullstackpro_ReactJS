import { useState, useEffect } from 'react';

// URL: https://sujeitoprogramador.com/rn-api/?api=posts


export default function ReqHttpForm() {

    // Requisição HTTP (Dados Vázios)
    const [dataNutri, setDataNutri] = useState([]);

    // Função Requisição HTTP (Ao abrir aplicação, carrega os dados da API)
    useEffect(() => {
        function loadAPI() {
            let url = 'https://sujeitoprogramador.com/rn-api/?api=posts';

            // faz a requisição na 'url'
            fetch(url)
            // Transformar o resultado em JSON
            .then((result) => result.json())
            .then((json) => {
                setDataNutri(json);
            });

        }

        loadAPI();
    }, []);


    return (
        <div className="container">
            <header>
                <h1>Conteúdos sobre nutrição</h1>
            </header>

            <section>

            {/* MAP = Percorrer dados um por um do do Array 'dataNutri' */}
                {dataNutri.map((item) => {
                    return (
                        <article key={item.id} className="card">
                            <img className="thumbnail" src={item.capa} alt={item.titulo} />
                            <div className="copy">
                                <h2 className="title">{item.titulo}</h2>
                                <p className="subtitle">{item.subtitulo}</p>
                            </div>
                        </article>
                    );
                })}
            </section>
        </div>
    )

}