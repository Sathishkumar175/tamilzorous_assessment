import { Request, Response } from 'express';
import pool from '../config/db';
export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, status, priority, assigned_to } = req.body;

    const newTask = await pool.query(
      'INSERT INTO tasks (title, description, status, priority, assigned_to) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, status, priority, assigned_to]
    );
    res.status(201).json(newTask.rows[0]);

  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      error: 'Failed to create task. Please check your input and try again.'
    });
  }
};

export const getTasks = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const role = (req as any).user?.role;

    let tasks;

    if (role === 'Employee') {
      tasks = await pool.query(
        'SELECT * FROM tasks WHERE assigned_to = $1',
        [userId]
      );
    }

    else {
      tasks = await pool.query('SELECT * FROM tasks');
    }
    res.json(tasks.rows);

  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      error: 'Failed to fetch tasks. Please try again later.'
    });
  }
};
export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, title, description, priority, assigned_to } = req.body;
    const updatedTask = await pool.query(
      'UPDATE tasks SET status = $1, title = $2, description = $3, priority = $4, assigned_to = $5 WHERE id = $6 RETURNING *',
      [status, title, description, priority, assigned_to, id]
    );
    res.json(updatedTask.rows[0]);

  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      error: 'Failed to update task. Please check your input and try again.'
    });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    res.status(204).send();

  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      error: 'Failed to delete task. Please try again later.'
    });
  }
};
