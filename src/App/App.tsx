import styles from './App.module.scss';
import { TodoList } from '../Modules/TodoList/TodoList';

const App = () => {
  return (
    <div className={styles.container}>
      <TodoList />
    </div>
  );
};

export default App;
