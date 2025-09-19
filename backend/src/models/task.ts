
export interface Task {
  id?: number;                     
  title: string;                   
  description?: string;            
  status: 'Assigned' | 'Started' | 'Hold' | 'Completed'; 
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';  
  assigned_to?: number;            
}
