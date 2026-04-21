import { AddTask } from '@/components/AddTask';
import TasksCard from '@/components/TasksCard';
import getTasks from '@/lib/tasks'
import React from 'react';

const TasksPage = async() => {
    const data = await getTasks();
    const tasks = data.tasks || [];
  return (
      <div >
          <h2>Tasks: {tasks.length}</h2>
          <AddTask></AddTask>

          <div className='grid grid-cols-3 gap-6 pt-8'>
              {
                tasks.map(task => <TasksCard key={task.id} task={task}></TasksCard>)  
              }
          </div>
    </div>
  )
}

export default TasksPage