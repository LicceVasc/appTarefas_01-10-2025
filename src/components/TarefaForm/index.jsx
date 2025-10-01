 import './style.css';

 export function TarefaForm(){
    return(
        <form className='form-tarefa'>
            <h3>Cadastro de Atividades</h3>
            <label htmlFor="titulo">Titulo</label>
            <input 
            type="text"
            id='titulo'
            name='titulo'
            placeholder='Ex. Estudar JS' />

            <label htmlFor="descricao">Descrição</label>
            <textarea 
            name="text" 
            id="descricao"
            placeholder='O que ´preciso para realizar essa tarefa'
            >
            </textarea>

            <label htmlFor="data_prazo">Data Limite</label>
            <input type="date"
            name='data_prazo'
            id='data_prazo' />

            <input type="submit" value='Cadastrar Tarefa' />
        </form>
    )
 }