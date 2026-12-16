import { useEffect, useState } from 'react'
import { initialColumns } from './data/initialData';
import Board from './components/Board';

function App(){

  const [history, setHistory] = useState(()=>{
    const savedColumns = localStorage.getItem("kanban-board");

    return {
      past: [],
      present: savedColumns ? JSON.parse(savedColumns) : initialColumns,
      future: []
    };
  });

  const columns = history.present

  useEffect(()=>{
    localStorage.setItem("kanban-board", JSON.stringify(columns))
  }, [columns]);


  function updateHistory(newColumns){
    setHistory((previousHistory)=>{
      return {
        past:[...previousHistory.past, previousHistory.present],
        present: newColumns,
        future:[]
      };
    })
  }


  function Undo(){
    setHistory((previousHistory)=>{
      if(previousHistory.past.length === 0){
        return previousHistory;
      }

      const previousState = previousHistory.past[
        previousHistory.past.length - 1
      ];

      return {
        past: previousHistory.past.slice(0, -1),
        present: previousState,
        future: [previousHistory.present, ...previousHistory.future]
      };
    })
  }


  function Redo(){
    setHistory((previousHistory)=>{
      if(previousHistory.future.length === 0){
        return previousHistory;
      }

      const nextState = previousHistory.future[0];

      return {
        past: [...previousHistory.past, previousHistory.present],
        present: nextState,
        future: previousHistory.future.slice(1)
      };
    })
  }

  function addTask(columnId, newTask){
    const updatedColumns = columns.map((column)=>{
      if(column.id === columnId){
        return {
          ...column,
          tasks: [...column.tasks, newTask]
        };
      }

      return column;
    })

    updateHistory(updatedColumns);
  }


  function updateTask(columnId, taskId, updatedTask){
    const updatedColumns = columns.map((column)=>{
      if(column.id === columnId){
        return {
          ...column,
          tasks: column.tasks.map((task)=>{
            if(task.id === taskId){
              return {
                ...task,
                ...updatedTask
              };
            }

            return task;
          })
        }
      }
      return column;
    });

    updateHistory(updatedColumns);
  }


  function deleteTask(columnId, taskId){
    const updatedColumns = columns.map((column)=>{
      if(column.id === columnId){
        return{
          ...column,
          tasks: column.tasks.filter((task) => task.id !== taskId)
        };
      }
      return column;
    })

    updateHistory(updatedColumns)

  }


  function moveTask(taskId, sourceColumnId, destinationColumnId){

    if(sourceColumnId === destinationColumnId){
      return;
    }
    const sourceColumn = columns.find(
      (column)=> column.id === sourceColumnId
    );

    if(!sourceColumn){
      return;
    }


    const taskToMove = sourceColumn.tasks.find(
      (task)=> task.id === Number(taskId)
    );

    if(!taskToMove){
      return;
    }

    const updatedColumns = columns.map((column)=>{
      if(column.id === sourceColumnId){
        return{
          ...column,
          tasks:column.tasks.filter(
            (task)=> task.id !== Number(taskId)
          )
        };
      }

      if(column.id === destinationColumnId){
        return {
          ...column,
          tasks:[...column.tasks, taskToMove]
        }
      };
      return column;
    })

    updateHistory(updatedColumns);
  }


  function reorderTask(taskId, sourceColumnId, destinationColumnId, targetTaskId, insertAfter){
    const sourceColumn = columns.find(
      (column) => column.id === sourceColumnId
    );

    if(!sourceColumn){
      return;
    }

    const destinationColumn = columns.find(
      (column) => column.id === destinationColumnId
    );

    const draggedTask = sourceColumn.tasks.find(
      (task) => task.id === Number(taskId)
    );


    if(!destinationColumn || !draggedTask){
      return;
    }

    if (sourceColumnId === destinationColumnId) {

      const updatedTasks = [...sourceColumn.tasks];

      // Remove the dragged task
      const [draggedTask] = updatedTasks.splice(
          updatedTasks.findIndex(
              (task) => task.id === Number(taskId)
          ),
          1
      );

      // Find the target task's position AFTER removal
      const targetIndex = updatedTasks.findIndex(
          (task) => task.id === Number(targetTaskId)
      );

      if (targetIndex === -1) {
          return;
      }

      // Decide whether to insert before or after the target
      const insertionIndex = insertAfter
          ? targetIndex + 1
          : targetIndex;

      updatedTasks.splice(insertionIndex, 0, draggedTask);

      const updatedColumns = columns.map((column) => {
          if (column.id === sourceColumnId) {
              return {
                  ...column,
                  tasks: updatedTasks
              };
        }

        return column;
    });
    updateHistory(updatedColumns);

    } else {

        const updatedDestinationTasks = [...destinationColumn.tasks];

        const targetIndex = updatedDestinationTasks.findIndex(
            (task) => task.id === Number(targetTaskId)
        );

        if (targetIndex === -1) {
            return;
        }

        const insertionIndex = insertAfter
            ? targetIndex + 1
            : targetIndex;

        updatedDestinationTasks.splice(
            insertionIndex,
            0,
            draggedTask
        );

        const updatedSourceTasks = sourceColumn.tasks.filter(
            (task) => task.id !== Number(taskId)
        );

        const updatedColumns = columns.map((column) => {
            if (column.id === sourceColumnId) {
                return {
                    ...column,
                    tasks: updatedSourceTasks
                };
            }

            if (column.id === destinationColumnId) {
                return {
                    ...column,
                    tasks: updatedDestinationTasks
                };
            }

            return column;
        });

        updateHistory(updatedColumns);
    }
  }

  return(
    <main className="app-shell">
      <header className="station-header">
        <div className="station-mark" aria-hidden="true"><span>M</span></div>
        <p className="station-kicker">EST. FOR THE JOURNEY AHEAD</p>
        <h1>Matrika Central Station</h1>
        <p className="station-tagline">Every task has a destination.</p>
      </header>

      <div className="history-controls">
            <span className="history-label">Journey history</span>
            <button
                onClick={Undo}
                disabled={history.past.length === 0}
                aria-label="Undo last change"
            >
                ↶ Undo
            </button>

            <button
                onClick={Redo}
                disabled={history.future.length === 0}
                aria-label="Redo last undone change"
            >
                ↷ Redo
            </button>
      </div>

      <Board columns={columns} addTask={addTask} updateTask={updateTask} deleteTask={deleteTask} moveTask={moveTask} reorderTask={reorderTask}/>
    </main>
  )
}

export default App
