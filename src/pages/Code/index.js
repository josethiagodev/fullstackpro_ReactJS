import { useState } from 'react';

import Form from '../../components/form/Form';
import Tasks from '../../components/form/Tasks';
import ReqHttpForm from '../../components/form/Reqhttp';


export default function Code(){
  const [aluno, setAluno] = useState('José Thiago');

  function handleChangeName(name){
    setAluno(name);
  }

  return (
    <div>
      <h1>Hello, Fullstack Pro!</h1>

      <h2>Aluno: {aluno}</h2>
      <button onClick={ () => handleChangeName('AMANDA') }>Alterar Nome</button>
      <br /><br /><br />

      <Form />
      <br /><br />

      <Tasks />
      <br /><br />

      <ReqHttpForm />

    </div>
  );
}