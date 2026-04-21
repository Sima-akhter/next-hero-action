import TasksCard from '@/components/TasksCard';
import getTasks from '@/lib/tasks'
import React from 'react';

const TasksPage = async() => {
    const data = await getTasks();
    const tasks = data.tasks || [];
  return (
      <div>
          <h2>Tasks: {tasks.length}</h2>

          <div className='grid grid-cols-3 gap-6 container mx-auto'>
              {
                tasks.map(task => <TasksCard key={task.id} task={task}></TasksCard>)  
              }
          </div>
    </div>
  )
}

export default TasksPage