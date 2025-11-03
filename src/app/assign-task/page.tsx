// // src/app/assign-task/page.tsx
// "use client";
// import { useAppContext } from "@/context/AppContext";
// import type { Task } from "@/context/AppContext";
// import Layout from "@/components/Layout";
// import { FormEvent, useState } from "react";

// export default function AssignTask() {
//   const { users, addTask, tasks, updateTaskStatus } = useAppContext();
//   const [userId, setUserId] = useState("");
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [deadline, setDeadline] = useState("");

//   const handleSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (userId && title && description && deadline) {
//       addTask({ userId, title, description, deadline });
//       setUserId("");
//       setTitle("");
//       setDescription("");
//       setDeadline("");
//     }
//   };

//   return (
//     <Layout>
//       <h1 className="text-2xl font-bold mb-4">Assign Task</h1>
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8"
//       >
//         <select
//           value={userId}
//           onChange={(e) => setUserId(e.target.value)}
//           className="border dark:border-gray-600 p-2 mb-4 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
//         >
//           <option value="">Select User</option>
//           {users.map((user) => (
//             <option key={user.id} value={user.id}>
//               {user.name}
//             </option>
//           ))}
//         </select>
//         <input
//           type="text"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="Task Title"
//           className="border p-2 mb-4 w-full"
//         />
//         <textarea
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder="Description"
//           className="border p-2 mb-4 w-full"
//         />
//         <input
//           type="date"
//           value={deadline}
//           onChange={(e) => setDeadline(e.target.value)}
//           className="border p-2 mb-4 w-full"
//         />
//         <button type="submit" className="bg-blue-500 text-white p-2 rounded">
//           Assign Task
//         </button>
//       </form>

//       <h2 className="text-xl font-bold mb-4">Task List</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {tasks.map((task) => (
//           <div
//             key={task.id}
//             className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
//           >
//             <h3 className="font-bold">{task.title}</h3>
//             <p>{task.description}</p>
//             <p>Deadline: {task.deadline}</p>
//             <p>Assigned to: {users.find((u) => u.id === task.userId)?.name}</p>
//             <select
//               value={task.status}
//               onChange={(e) =>
//                 updateTaskStatus(task.id, e.target.value as Task["status"])
//               }
//               className="border p-2 mt-2"
//             >
//               <option>Pending</option>
//               <option>In Progress</option>
//               <option>Completed</option>
//             </select>
//           </div>
//         ))}
//       </div>
//     </Layout>
//   );
// }
// src/app/assign-task/page.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import type { Task } from "@/context/AppContext";
import Layout from "@/components/Layout";
import { FormEvent, useState } from "react";

export default function AssignTask() {
  const { users, addTask, tasks, updateTaskStatus } = useAppContext();
  const [userId, setUserId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (userId && title && description && deadline) {
      addTask({ userId, title, description, deadline });
      setUserId("");
      setTitle("");
      setDescription("");
      setDeadline("");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Assign Task</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8"
      >
        <select
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="border dark:border-gray-600 p-2 mb-4 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
        >
          <option value="">Select User</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task Title"
          className="border p-2 mb-4 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border p-2 mb-4 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="border p-2 mb-4 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Assign Task
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4">Task List</h2>
      <div className="flex gap-4 mb-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 bg-white dark:bg-gray-700 text-black dark:text-white"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search tasks..."
          className="border p-2 flex-1 bg-white dark:bg-gray-700 text-black dark:text-white"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md"
          >
            <h3 className="font-bold">{task.title}</h3>
            <p>{task.description}</p>
            <p>Deadline: {task.deadline}</p>
            <p>
              Assigned to:{" "}
              {users.find((u) => u.id === task.userId)?.name || "Unknown User"}
            </p>
            <select
              value={task.status}
              onChange={(e) =>
                updateTaskStatus(task.id, e.target.value as Task["status"])
              }
              className="border p-2 mt-2 bg-white dark:bg-gray-700 text-black dark:text-white"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        ))}
      </div>
    </Layout>
  );
}
