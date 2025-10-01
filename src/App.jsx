
import './App.css'
import { Header } from './components/ui/Header';
import { TarefaForm } from './components/TarefaForm';

function App() {

  return (
    
    <div className='container'>
      <Header />

      <main>
        <TarefaForm />
        <div>Listara de Tarefas</div>
      </main>
    </div>
  )
}

export default App;
