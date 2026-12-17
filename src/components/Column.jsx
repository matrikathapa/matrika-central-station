import { useState } from 'react'
import TaskCard from './TaskCard';

const Column = ({column, addTask, updateTask, deleteTask, moveTask, reorderTask}) => {
  const stationArea = {
    1: { title: 'Ticket Office', note: 'Awaiting departure.', stage: 'TO DO', emptyMessage: 'No tickets awaiting departure.' },
    2: { title: 'On the Platform', note: 'Currently in motion.', stage: 'IN PROGRESS', emptyMessage: 'This platform is currently clear.' },
    3: { title: 'Arrived', note: 'Journey completed.', stage: 'DONE', emptyMessage: 'No journeys completed yet.' }
  }[column.id] || { title: column.title, note: '', stage: '', emptyMessage: 'No tasks in this destination.' };
  const [showForm, setShowForm] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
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

  function handleDragEnter(){
    setIsDragOver(true);
  }

  function handleDragLeave(event){
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragOver(false);
    }
  }


  function handleDrop(event){
     
    event.preventDefault();
    setIsDragOver(false);

    const taskId = event.dataTransfer.getData("taskId");

    const sourceColumnId = Number(
      event.dataTransfer.getData("sourceColumnId")
    );

    moveTask(taskId, sourceColumnId, column.id);
  }

  return (
    <section className={`column destination-${column.id}${isDragOver ? ' is-drop-target' : ''}`} onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop} aria-label={stationArea.title}>
      <div className="destination-sign">
        <span className="destination-number">{String(column.id).padStart(2, '0')}</span>
        <div><h2>{stationArea.title}</h2><p>{stationArea.note}</p>{stationArea.stage && <span className="destination-stage">· {stationArea.stage}</span>}</div>
      </div>

      <button onClick={()=> setShowForm(true)} className="add-task-btn" aria-expanded={showForm}>
        + Add Task
      </button>

      {
        showForm && (
          <form className="task-form" onSubmit={handleSubmit}>
            <h3 className="service-form-heading">ISSUE A NEW TICKET</h3>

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

            <div className="service-form-actions">
              <button type="submit">Add Task</button>
              <button type="button" onClick={()=> setShowForm(false)}>Cancel</button>
            </div>
          </form>
        )
      }

      {column.tasks.length === 0 && (
        <p className="column-empty-state">{stationArea.emptyMessage}</p>
      )}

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
