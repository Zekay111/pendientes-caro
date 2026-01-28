const express = require('express');
const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Initialize database
const db = new Database('pendientes.db');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    notes TEXT,
    category TEXT,
    subcategory TEXT,
    date TEXT,
    is_today INTEGER DEFAULT 0,
    completed INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  );

  CREATE INDEX IF NOT EXISTS idx_tasks_user ON tasks(user_id);
  CREATE INDEX IF NOT EXISTS idx_tasks_completed ON tasks(completed);
`);

// Check if default user exists, if not create it
const checkUser = db.prepare('SELECT * FROM users WHERE username = ?').get('caro');
if (!checkUser) {
  const passwordHash = bcrypt.hashSync('caro2025', 10);
  db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run('caro', passwordHash);
  console.log('✅ Usuario default creado: caro / caro2025');
}

// API Routes

// Login
app.post('/api/login', (req, res) => {
  const { password } = req.body;
  
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get('caro');
  
  if (!user) {
    return res.status(401).json({ success: false, message: 'Usuario no encontrado' });
  }
  
  const validPassword = bcrypt.compareSync(password, user.password_hash);
  
  if (!validPassword) {
    return res.status(401).json({ success: false, message: 'Contraseña incorrecta' });
  }
  
  res.json({ success: true, userId: user.id, username: user.username });
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  try {
    const userId = 1; // Default user for simplicity
    const tasks = db.prepare('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC').all(userId);
    res.json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create task
app.post('/api/tasks', (req, res) => {
  try {
    const userId = 1; // Default user
    const { title, notes, category, subcategory, date, isToday } = req.body;
    
    const result = db.prepare(`
      INSERT INTO tasks (user_id, title, notes, category, subcategory, date, is_today)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(userId, title, notes || '', category || '', subcategory || '', date || '', isToday ? 1 : 0);
    
    const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);
    res.json({ success: true, task: newTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, notes, category, subcategory, date, isToday, completed } = req.body;
    
    db.prepare(`
      UPDATE tasks 
      SET title = ?, notes = ?, category = ?, subcategory = ?, date = ?, is_today = ?, completed = ?
      WHERE id = ?
    `).run(title, notes || '', category || '', subcategory || '', date || '', isToday ? 1 : 0, completed ? 1 : 0, id);
    
    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    res.json({ success: true, task: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Toggle task completion
app.patch('/api/tasks/:id/toggle', (req, res) => {
  try {
    const { id } = req.params;
    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    
    if (!task) {
      return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
    }
    
    const newCompleted = task.completed ? 0 : 1;
    db.prepare('UPDATE tasks SET completed = ? WHERE id = ?').run(newCompleted, id);
    
    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    res.json({ success: true, task: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Serve the app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log('');
  console.log('✨════════════════════════════════════════✨');
  console.log('💜  Los Pendientes de Caro - Servidor   💜');
  console.log('✨════════════════════════════════════════✨');
  console.log('');
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`📱 Acceso desde red local: http://[TU-IP]:${PORT}`);
  console.log('');
  console.log('👤 Usuario: caro');
  console.log('🔐 Contraseña: caro2025');
  console.log('');
  console.log('💡 Para detener el servidor: Ctrl + C');
  console.log('✨════════════════════════════════════════✨');
  console.log('');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Cerrando servidor...');
  db.close();
  process.exit(0);
});
