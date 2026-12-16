import Column from './Column';

const Board = ({columns, addTask, updateTask, deleteTask, moveTask, reorderTask}) => {
  return (
    <div className="station-board" aria-label="Task destinations">
      {columns.map((column)=>{
          return (
          <Column
          key = {column.id}
          column = {column}
          addTask = {addTask}
          updateTask = {updateTask}
          deleteTask = {deleteTask}
          moveTask = {moveTask}
          reorderTask = {reorderTask}
          />
        )
        })}
    </div>
  )
}

export default Board



// What about the optional features?
// Remember, we deliberately kept the scope limited.

// These are not required for our first release:
// - Multiple boards.
// - Labels and tags.
// - Priority filters.
// - Due dates.
// - Search functionality.
// - Authentication.
// - Advanced animations.
// We can revisit them later if there's a genuine reason.
