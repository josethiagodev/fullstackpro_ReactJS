import { useState, useEffect } from "react";

export default function Form() {
    const [input, setInput] = useState('');
    const [tasks, setTasks] = useState([
        'Pagar a conta de energia.',
        'Pagar a conta de água.',
        'Pagar a conta de telefone.',
    ]);

    // Quando aplicação abrir
    useEffect(() => {
        // Acessando localStorage e buscando se existe algum dado salvo
        const tasksStorage = localStorage.getItem('@task');

        if(tasksStorage) {
            // Preenchendo Array 'setTasks' + Convertendo JSON em Array
            setTasks(JSON.parse(tasksStorage));
        }
    }, []);

    // Quando montar componente na tela, chama o 'useEffect'
    useEffect(() => {
        // Armazenando dados estáticos no localStorage + Convertendo Array em JSON
        localStorage.setItem('@task', JSON.stringify(tasks));
    }, [tasks]);

    // Registrar tarefas
    function handleRegisterTask(e) {
        e.preventDefault();

        // Pegando todas tarefas do array + Adicionando nova tarefa no array
        setTasks([...tasks, input]);
        // Deixando o campo do input vazio após clicar no button (Registrar tarefa)
        setInput('');
    }

    return (
        <div>
            <h1>Cadastrar suas tarefas</h1>
            <form onSubmit={handleRegisterTask}>
                <label>Nome da tarefa:</label><br />
                <input 
                    type="text" name="task" 
                    placeholder="Digite uma tarefa..." 
                    value={input}
                    onChange={ (e) => setInput(e.target.value) }
                />

                <button type="submit">Registrar tarefa</button>
            </form>

            <br /><br />

            <ul>
                {tasks.map(task => (
                    <li key={task}>{task}</li>
                ))}
            </ul>
        </div>
    );
}