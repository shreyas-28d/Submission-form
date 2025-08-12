import { useState } from 'react';
import './App.css';

function App() {
  const [todoFormData, setToDoFormData] = useState({
    taskAssignee: '',
    taskName: '',
    taskPriority: '',
    taskStatus: ''
  });

  const [toDoList, setToDoList] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // to track which row is being edited

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setToDoFormData({ ...todoFormData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      // update existing task
      const updatedList = [...toDoList];
      updatedList[editIndex] = todoFormData;
      setToDoList(updatedList);
      setEditIndex(null); // reset edit mode
    } else {
      // add new task
      setToDoList([...toDoList, todoFormData]);
    }
    // clear form
    setToDoFormData({
      taskAssignee: '',
      taskName: '',
      taskPriority: '',
      taskStatus: ''
    });
  };

  // Delete specific row by index
  const handleDelete = (index) => {
    const updatedList = toDoList.filter((_, i) => i !== index);
    setToDoList(updatedList);
    if (editIndex === index) {
      setEditIndex(null); // if editing deleted row, cancel edit mode
      setToDoFormData({
        taskAssignee: '',
        taskName: '',
        taskPriority: '',
        taskStatus: ''
      });
    }
  };

  // Show data in form for editing
  const handleShow = (index) => {
    setToDoFormData(toDoList[index]);
    setEditIndex(index);
  };

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Task Assignee </label>
            <input
              type="text"
              name="taskAssignee"
              value={todoFormData.taskAssignee}
              onChange={inputHandler}
              placeholder="Assignee"
            />
          </div>
          <br />
          <div>
            <label>Task Name </label>
            <input
              type="text"
              name="taskName"
              value={todoFormData.taskName}
              onChange={inputHandler}
              placeholder="Task Name"
            />
          </div>
          <br />
          <div>
            <label>Task Priority </label>
            <select
              name="taskPriority"
              value={todoFormData.taskPriority}
              onChange={inputHandler}
            >
              <option value="">Select Priority</option>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>
          <br />
          <div>
            <label>Task Status </label>
            <select
              name="taskStatus"
              value={todoFormData.taskStatus}
              onChange={inputHandler}
            >
              <option value="">Select Status</option>
              <option value="INPROGRESS">INPROGRESS</option>
              <option value="DONE">DONE</option>
            </select>
          </div>
          <br />
          <button type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
        </form>

        <h2>Tasks List</h2>
        <table className="tasks-table" border="1" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>Assignee</th>
              <th>Task Name</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {toDoList.map((task, idx) => (
              <tr key={idx}>
                <td>{task.taskAssignee}</td>
                <td>{task.taskName}</td>
                <td>{task.taskPriority}</td>
                <td>{task.taskStatus}</td>
                <td>
                  <button
                    onClick={() => handleShow(idx)}
                    style={{
                      backgroundColor: 'blue',
                      color: 'white',
                      padding: '5px 10px',
                      marginRight: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Show
                  </button>
                  <button
                    onClick={() => handleDelete(idx)}
                    style={{
                      backgroundColor: 'red',
                      color: 'white',
                      padding: '5px 10px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
