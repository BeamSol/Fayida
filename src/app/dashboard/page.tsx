// src/app/dashboard/page.tsx
"use client";
import { useAppContext } from "@/context/AppContext";
import Layout from "@/components/Layout";
import { FaUsers, FaTasks, FaBuilding } from "react-icons/fa";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useRef } from 'react';

export default function Dashboard() {
  const { users, tasks, departments } = useAppContext();
  const reportRef = useRef<HTMLDivElement>(null);

  const generateReport = () => {
    const doc = new jsPDF();
    doc.text('Admin Dashboard Report', 10, 10);
    doc.text(`Total Users: ${users.length}`, 10, 20);
    doc.text(`Total Tasks: ${tasks.length}`, 10, 30);
    doc.text(`Total Departments: ${departments.length}`, 10, 40);
    
    doc.text('Users:', 10, 50);
    users.forEach((user, index) => {
      doc.text(`${index + 1}. ${user.name} - ${user.department} - ${user.status}`, 10, 60 + index * 10);
    });
    
    doc.text('Tasks:', 10, 80 + users.length * 10);
    tasks.forEach((task, index) => {
      doc.text(`${index + 1}. ${task.title} - ${task.status}`, 10, 90 + users.length * 10 + index * 10);
    });
    
    doc.save('dashboard-report.pdf');
  };

  const generateJPG = () => {
    if (reportRef.current) {
      html2canvas(reportRef.current).then((canvas) => {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/jpeg');
        link.download = 'dashboard.jpg';
        link.click();
      });
    }
  };

  return (
    <Layout>
      <div ref={reportRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card for Users */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
          <FaUsers className="text-4xl text-blue-500 mr-4" />
          <div>
            <h2 className="text-2xl font-bold">{users.length}</h2>
            <p>Total Users</p>
          </div>
        </div>
        {/* Card for Tasks */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
          <FaTasks className="text-4xl text-green-500 mr-4" />
          <div>
            <h2 className="text-2xl font-bold">{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>
        </div>
        {/* Card for Departments */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
          <FaBuilding className="text-4xl text-red-500 mr-4" />
          <div>
            <h2 className="text-2xl font-bold">{departments.length}</h2>
            <p>Total Departments</p>
          </div>
        </div>
      </div>
      <div className="mt-6 flex gap-4">
        <button
          onClick={generateReport}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Generate PDF Report
        </button>
        <button
          onClick={generateJPG}
          className="bg-green-500 text-white p-2 rounded"
        >
          Generate JPG Screenshot
        </button>
      </div>
    </Layout>
  );
}
