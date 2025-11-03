// // src/app/users/page.tsx
// "use client";
// import { useAppContext } from "@/context/AppContext";
// import type { User } from "@/context/AppContext";
// import Layout from "@/components/Layout";
// import { useState } from "react";

// type UserForm = {
//   name: string;
//   department: string;
//   role: string;
//   status: "Active" | "Inactive";
// };

// export default function Users() {
//   const { users, addUser, updateUser, deleteUser } = useAppContext();
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingUser, setEditingUser] = useState<User | null>(null);
//   const [form, setForm] = useState<UserForm>({
//     name: "",
//     department: "",
//     role: "",
//     status: "Active",
//   });

//   const openModal = (user?: User) => {
//     setEditingUser(user || null);
//     setForm(
//       user
//         ? {
//             name: user.name,
//             department: user.department,
//             role: user.role,
//             status: user.status,
//           }
//         : { name: "", department: "", role: "", status: "Active" }
//     );
//     setIsModalOpen(true);
//   };

//   const handleSubmit = () => {
//     if (editingUser) {
//       updateUser(editingUser.id, form);
//     } else {
//       addUser(form);
//     }
//     setIsModalOpen(false);
//   };

//   return (
//     <Layout>
//       <h1 className="text-2xl font-bold mb-4">User Management</h1>
//       <button
//         onClick={() => openModal()}
//         className="bg-green-500 text-white p-2 rounded mb-4"
//       >
//         Add User
//       </button>
//       <table className="w-full bg-white dark:bg-gray-800 shadow-md rounded-lg">
//         <thead>
//           <tr className="bg-gray-200 dark:bg-gray-700">
//             <th className="p-2">Name</th>
//             <th className="p-2 hidden md:table-cell">Department</th>
//             <th className="p-2 hidden md:table-cell">Role</th>
//             <th className="p-2">Status</th>
//             <th className="p-2">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id}>
//               <td className="p-2">{user.name}</td>
//               <td className="p-2 hidden md:table-cell">{user.department}</td>
//               <td className="p-2 hidden md:table-cell">{user.role}</td>
//               <td className="p-2">{user.status}</td>
//               <td className="p-2">
//                 <button
//                   onClick={() => openModal(user)}
//                   className="text-blue-500 mr-2"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => deleteUser(user.id)}
//                   className="text-red-500"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Simple Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
//           <div className="bg-white p-6 rounded-lg">
//             <h2 className="text-xl mb-4">
//               {editingUser ? "Edit User" : "Add User"}
//             </h2>
//             <input
//               type="text"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//               placeholder="Name"
//               className="border p-2 mb-2 w-full"
//             />
//             <input
//               type="text"
//               value={form.department}
//               onChange={(e) => setForm({ ...form, department: e.target.value })}
//               placeholder="Department"
//               className="border p-2 mb-2 w-full"
//             />
//             <input
//               type="text"
//               value={form.role}
//               onChange={(e) => setForm({ ...form, role: e.target.value })}
//               placeholder="Role"
//               className="border p-2 mb-2 w-full"
//             />
//             <select
//               value={form.status}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   status: e.target.value as "Active" | "Inactive",
//                 })
//               }
//               className="border p-2 mb-2 w-full"
//             >
//               <option>Active</option>
//               <option>Inactive</option>
//             </select>
//             <button
//               onClick={handleSubmit}
//               className="bg-blue-500 text-white p-2 rounded mr-2"
//             >
//               Save
//             </button>
//             <button
//               onClick={() => setIsModalOpen(false)}
//               className="bg-gray-500 text-white p-2 rounded"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//     </Layout>
//   );
// }

// src/app/users/page.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import type { User } from "@/context/AppContext";
import Layout from "@/components/Layout";
import { useState } from "react";

type UserForm = {
  name: string;
  department: string;
  role: string;
  status: "Active" | "Inactive";
};

export default function Users() {
  const { users, addUser, updateUser, deleteUser } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form, setForm] = useState<UserForm>({
    name: "",
    department: "",
    role: "",
    status: "Active",
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const openModal = (user?: User) => {
    setEditingUser(user || null);
    setForm(
      user
        ? {
            name: user.name,
            department: user.department,
            role: user.role,
            status: user.status,
          }
        : { name: "", department: "", role: "", status: "Active" }
    );
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (editingUser) {
      updateUser(editingUser.id, form);
    } else {
      addUser(form);
    }
    setIsModalOpen(false);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      deleteUser(userToDelete.id);
    }
    setIsDeleteModalOpen(false);
    setUserToDelete(null);
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">User Management</h1>
      <button
        onClick={() => openModal()}
        className="bg-green-500 text-white p-2 rounded mb-4"
      >
        Add User
      </button>
      <table className="w-full bg-white dark:bg-gray-800 shadow-md rounded-lg">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            <th className="p-2">Name</th>
            <th className="p-2 hidden md:table-cell">Department</th>
            <th className="p-2 hidden md:table-cell">Role</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="p-2">{user.name}</td>
              <td className="p-2 hidden md:table-cell">{user.department}</td>
              <td className="p-2 hidden md:table-cell">{user.role}</td>
              <td className="p-2">{user.status}</td>
              <td className="p-2">
                <button
                  onClick={() => openModal(user)}
                  className="text-blue-500 mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setUserToDelete(user);
                    setIsDeleteModalOpen(true);
                  }}
                  className="text-red-500"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl mb-4 text-black dark:text-white">
              {editingUser ? "Edit User" : "Add User"}
            </h2>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="border dark:border-gray-600 p-2 mb-2 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
            <input
              type="text"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              placeholder="Department"
              className="border dark:border-gray-600 p-2 mb-2 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
            <input
              type="text"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Role"
              className="border dark:border-gray-600 p-2 mb-2 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            />
            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as "Active" | "Inactive",
                })
              }
              className="border dark:border-gray-600 p-2 mb-2 w-full bg-white dark:bg-gray-700 text-black dark:text-white"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white p-2 rounded mr-2"
            >
              Save
            </button>
            <button
              onClick={() => setIsModalOpen(false)}
              className="bg-gray-500 text-white p-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
            <h2 className="text-xl mb-4 text-black dark:text-white">
              Confirm Delete
            </h2>
            <p className="text-black dark:text-white mb-4">
              Are you sure you want to delete {userToDelete?.name}?
            </p>
            <button
              onClick={confirmDelete}
              className="bg-red-500 text-white p-2 rounded mr-2"
            >
              Yes
            </button>
            <button
              onClick={() => {
                setIsDeleteModalOpen(false);
                setUserToDelete(null);
              }}
              className="bg-gray-500 text-white p-2 rounded"
            >
              No
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
