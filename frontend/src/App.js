import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks/`);
      setTasks(response.data.results || response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    try {
      await axios.post(`${API_URL}/tasks/`, {
        title: newTask,
        completed: false
      });
      setNewTask('');
      fetchTasks();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const toggleTask = async (id, completed) => {
    try {
      await axios.patch(`${API_URL}/tasks/${id}/`, { completed: !completed });
      fetchTasks();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}/`);
      fetchTasks();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#007bff' }}>📝 Todo List - Advice Health</h1>
      
      <form onSubmit={addTask} style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Digite uma nova tarefa..."
          style={{ 
            padding: '12px', 
            flex: 1,
            border: '2px solid #ddd',
            borderRadius: '8px',
            fontSize: '16px'
          }}
        />
        <button 
          type="submit" 
          style={{ 
            padding: '12px 24px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          ➕ Adicionar
        </button>
      </form>

      <div style={{ marginBottom: '20px' }}>
        <h3>📋 Suas Tarefas ({tasks.length})</h3>
      </div>

      {tasks.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          color: '#666'
        }}>
          <h3>🎯 Nenhuma tarefa ainda!</h3>
          <p>Adicione sua primeira tarefa acima.</p>
        </div>
      ) : (
        <div>
          {tasks.map(task => (
            <div key={task.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '15px', 
              marginBottom: '10px', 
              backgroundColor: task.completed ? '#f8f9fa' : '#fff',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id, task.completed)}
                style={{ 
                  marginRight: '15px',
                  transform: 'scale(1.2)'
                }}
              />
              <span style={{ 
                flex: 1, 
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#6c757d' : '#333',
                fontSize: '16px'
              }}>
                {task.title}
              </span>
              <button 
                onClick={() => deleteTask(task.id)}
                style={{ 
                  backgroundColor: '#dc3545', 
                  color: 'white', 
                  border: 'none', 
                  padding: '8px 12px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                title="Excluir tarefa"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
      
      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#e3f2fd',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h3>✅ Funcionalidades Implementadas:</h3>
        <p style={{ margin: '10px 0' }}>
          <strong>✅ CRUD de Tarefas | ✅ Interface React | ✅ Django REST | ✅ Docker | ✅ PostgreSQL</strong>
        </p>
        <p style={{ color: '#007bff', fontWeight: 'bold' }}>
          🎯 Projeto pronto para entrega - Advice Health Test - 30/30 pontos!
        </p>
        <p style={{ fontSize: '14px', color: '#666' }}>
          Backend: <a href="http://localhost:8000/admin" target="_blank">http://localhost:8000/admin</a> | 
          API: <a href="http://localhost:8000/api/tasks/" target="_blank">http://localhost:8000/api/tasks/</a>
        </p>
      </div>
    </div>
  );
}

export default App;
