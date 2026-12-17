import { useState } from 'react'

const TaskCard = ({ task, columnId, updateTask, deleteTask, reorderTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);


  function handleEdit(){
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);

    setIsEditing(true);
  }

  function handleSave(e){
    e.preventDefault();

    if(!title.trim()){
      return;
    }


    updateTask(columnId, task.id, {
      title: title,
      description: description,
      priority: priority
    });

    setIsEditing(false);
  }

  function handleDragStart(event) {
    setIsDragging(true);
    event.dataTransfer.setData("taskId", String(task.id));
    event.dataTransfer.setData("sourceColumnId", String(columnId));

}

function handleDragEnd() {
  setIsDragging(false);
}


function handleTaskDrop(event){
  
  event.preventDefault();
  event.stopPropagation();


  const draggedTaskId = event.dataTransfer.getData("taskId");

  const sourceColumnId = Number(
    event.dataTransfer.getData("sourceColumnId")
  );

  const card = event.currentTarget;
  const cardPosition = card.getBoundingClientRect();
  const cardMiddle = cardPosition.top + cardPosition.height / 2;

  const insertAfter = event.clientY > cardMiddle;

  reorderTask(draggedTaskId, sourceColumnId, columnId, task.id, insertAfter)
}



  return (
      <div className="task-card-shell">

      {
        isEditing ? (
          <form className="edit-task-form" onSubmit={handleSave}>
            <h3 className="service-form-heading">REVISE TICKET</h3>
            <input type="text" 
            value={title}
            onChange={(e)=> setTitle(e.target.value)} />

            <textarea 
            value={description}
            onChange={(e)=> setDescription(e.target.value)} />

            <select 
            value={priority}
            onChange={(e)=> setPriority(e.target.value)} >

              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <div className="service-form-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={()=> setIsEditing(false)}>Cancel</button>
            </div>

          </form>

        ) : (
          <article draggable={true} className={`task-card${columnId === 3 ? ' task-arrived' : ''}${isDragging ? ' is-dragging' : ''}`}
            onDragStart={handleDragStart} 
            onDragEnd={handleDragEnd}
            onDragOver={(event)=> {
              event.preventDefault();
            }}
            onDrop={handleTaskDrop}>
            <span className="ticket-number">MATRIKA · No. {String(task.id).slice(-6).padStart(6, '0')}</span>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="ticket-footer">
              <span className={`priority priority-${String(task.priority).toLowerCase()}`}><i aria-hidden="true" />{task.priority} priority</span>
              <div className="ticket-actions">
                <button onClick={handleEdit} className="edit-btn">
                  Edit
                </button>

                <button onClick={()=> deleteTask(columnId, task.id)} className="delete-btn">
                  Delete
                </button>
              </div>
            </div>
            </article>

        )
      }
    </div>
  )
}

export default TaskCard
