import { useState } from "react";

export default function Form() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [idade, setIdade] = useState('');

    const [user, setUser] = useState({});

    function handleRegisterUser(e) {
        e.preventDefault();

        alert(`Usuário ${name} registrado com sucesso!`);

        setUser({
            name: name,
            email: email,
            idade: idade
        });
    }

    return (
        <div>
            <h1>Cadastrar usuário</h1>
            <form onSubmit={handleRegisterUser}>
                <label>Nome:</label><br />
                <input 
                    type="text" name="name" 
                    placeholder="Digite seu nome aqui..." 
                    value={name}
                    onChange={ (e) => setName(e.target.value) }
                />

                <label>E-mail:</label><br />
                <input 
                    type="text" name="email" 
                    placeholder="Digite seu e-mail aqui..." 
                    value={email}
                    onChange={ (e) => setEmail(e.target.value) }
                />

                <label>Idade:</label><br />
                <input 
                    type="text" name="age" 
                    placeholder="Digite sua idade aqui..."
                    value={idade}
                    onChange={ (e) => setIdade(e.target.value) }
                />

                <button type="submit">Registrar</button>
            </form>

            <br /><br />

            <div>
                <span>Seja bem-vindo: {user.name}</span><br />
                <span>Seu e-mail: {user.email}</span><br />
                <span>Sua idade: {user.idade}</span><br />
            </div>
        </div>
    );
}