import { useState } from 'react'
import TaskCard from './TaskCard';

const Column = ({column, addTask, updateTask, deleteTask, moveTask, reorderTask}) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');


  function handleSubmit(e){
    e.preventDefault();

    if(!title.trim()){
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      description: description,
      priority: priority
    };

    addTask(column.id, newTask);

    setTitle('');
    setDescription('');
    setPriority('Medium');
    setShowForm(false);

  }


  function handleDragOver(event){
    event.preventDefault();
  }


  function handleDrop(event){
     
    event.preventDefault();

    const taskId = event.dataTransfer.getData("taskId");

    const sourceColumnId = Number(
      event.dataTransfer.getData("sourceColumnId")
    );

    moveTask(taskId, sourceColumnId, column.id);
  }

  return (
    <div className="column" onDragOver={handleDragOver} onDrop={handleDrop}>
      <h2>{column.title}</h2>

      <button onClick={()=> setShowForm(true)} className="add-task-btn">
        + Add Task
      </button>

      {
        showForm && (
          <form onSubmit={handleSubmit}>
            <h3>Add a new task</h3>

            <input type="text"
            placeholder='Task Title'
            value={title}
            onChange={(e)=> setTitle(e.target.value)} />

            <textarea 
            placeholder='Task description'
            value={description}
            onChange={(e)=> setDescription(e.target.value)} />

            <select 
            value={priority}
            onChange={(e)=> setPriority(e.target.value)}>

              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <button type="submit">Add Task</button>

            <button
            type="button"
            onClick={()=> setShowForm(false)}>Cancel</button>
          </form>
        )
      }

      {column.tasks.map((task)=>{
          return (
          <TaskCard
          key = {task.id}
          task = {task}
          columnId = {column.id}
          updateTask = {updateTask}
          deleteTask = {deleteTask}
          reorderTask = {reorderTask}
          />
        )
        })}
    </div>
  )
}

export default Column
