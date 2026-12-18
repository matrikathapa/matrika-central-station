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
