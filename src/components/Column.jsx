import { useState } from 'react'
import TaskCard from './TaskCard';

const Column = ({column, addTask, updateTask, deleteTask, moveTask, reorderTask}) => {
  const stationArea = {
    1: { title: 'Ticket Office', note: 'Awaiting departure.' },
    2: { title: 'On the Platform', note: 'Currently in motion.' },
    3: { title: 'Arrived', note: 'Journey completed.' }
  }[column.id] || { title: column.title, note: '' };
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
    <section className={`column destination-${column.id}`} onDragOver={handleDragOver} onDrop={handleDrop} aria-label={stationArea.title}>
      <div className="destination-sign">
        <span className="destination-number">{String(column.id).padStart(2, '0')}</span>
        <div><h2>{stationArea.title}</h2><p>{stationArea.note}</p></div>
      </div>

      <button onClick={()=> setShowForm(true)} className="add-task-btn" aria-expanded={showForm}>
        + Add Task
      </button>

      {
        showForm && (
          <form className="task-form" onSubmit={handleSubmit}>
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
    </section>
  )
}

export default Column
