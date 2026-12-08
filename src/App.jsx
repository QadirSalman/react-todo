import { useState } from 'react';
import AddTodo from './components/AddTodo';
import AppName from './components/AppName';
import TodoItems from './components/TodoItems';

function App() {

  const initialTodoItems = [
    {
      id: 1,
      name: 'Buy Milk',
      dueDate: '4/10/23',
    },
    {
      id: 2,
      name: 'Go to School',
      dueDate: '5/12/24',
    },
    {
      id: 3,
      name: 'Go to School 2',
      dueDate: '5/12/24',
    },
    {
      id: 4,
      name: 'Go to School 3',
      dueDate: '5/12/24',
    },
  ]

  const [todoItems, setTodoItems] = useState(initialTodoItems)

  return (
    <>
      <AppName />
      <AddTodo />
      <TodoItems todoItems={initialTodoItems} />
    </>
  )
}

export default App
