import { Router } from 'express';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/taskController';
import { authenticate } from '../middlewares/auth';

const router = Router();

// Create task
router.post('/', authenticate, createTask);

// Get all tasks 
router.get('/', authenticate, getTasks);

// Update task
router.put('/:id', authenticate, updateTask);

// Delete task
router.delete('/:id', authenticate, deleteTask);

export default router;
