import React, { useEffect } from 'react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import { useState } from 'react';

export default function TrendAnalysis() {

    const [yearlyData, setYearlyData] = useState([]);
    const [monthlyData, setMonthlyData] = useState([]);
    const [genderData, setGenderData] = useState([]);
    const [incomeData, setIncomeData] = useState([]);
    
    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
    useEffect(()=>{
        getSalesTrendYearly();
        getSalesTrendMonthly();
        getSalesTrendGender();
        getSalesbyIncome();
    },[]);

    const getSalesTrendYearly = async () => {
        try {
          const response = await fetch('http://localhost:5000/sales/trend/yearly',{
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          });
          if(response.ok){
            const data = await response.json();
            console.log("Sales Trend Yearly Data:", data);
            setYearlyData(data);
          }
        } catch (error) {
          console.error("Error fetching yearly sales trend data:", error);
        }
    };

    const getSalesTrendMonthly = async () => {
        try {
          const response = await fetch('http://localhost:5000/sales/trend/monthly',{
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          });
          if(response.ok){
            const data = await response.json();
            console.log("Sales Trend Monthly Data:", data);
            setMonthlyData(data);
          }
        } catch (error) {
          console.error("Error fetching yearly sales trend data:", error);
        }
    };

    const getSalesTrendGender = async () => {
        try {
          const response = await fetch('http://localhost:5000/sales/gender',{
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          });
          if(response.ok){
            const data = await response.json();
            console.log("Sales Trend Data by Gender:", data);
            setGenderData(data);
          }
        } catch (error) {
          console.error("Error fetching gender sales trend data:", error);
        }
    };

    const getSalesbyIncome = async () => {
        try {
          const response = await fetch('http://localhost:5000/sales/income',{
            method: 'GET',
            headers: {
              'Content-Type': 'application/json'
            }
          });
          if(response.ok){
            const data = await response.json();
            console.log("Sales Trend Data by Income:", data);
            setIncomeData(data);
          }
        } catch (error) {
          console.error("Error fetching income sales trend data:", error);
        }
    };



  return (
    <div className='w-full h-full grid grid-cols-2 gap-6 p-12'>

    <div className='rounded-xl shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: "left"}}>Yearly sales Line Chart</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={yearlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="BrandName" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="TotalSaleAmount" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
      </div>

    <div className='rounded-xl shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: "left"}}>Yearly Sales Bar chart</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={yearlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="BrandName" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="TotalUnitsSold" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
      </div>

    <div className='rounded-xl shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: "left"}}>Monthly Sales Bar Chart</h2>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="SaleMonth" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="TotalUnitsSold" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
      </div>

    <div className='rounded-xl shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: "left"}}>Monthly Sales Line Chart</h2>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="SaleMonth" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="TotalSaleAmount" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
      </div>

    
    <div className='rounded-xl h-[500px] shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: "left"}}>Sales By Gender</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={genderData}
            dataKey="BuyCount"
            nameKey="Gender"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label={({ Gender, percent }) =>
              `${Gender} ${(percent * 100).toFixed(0)}%`
            }
          >
            {genderData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value} purchases`, "Buy Count"]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      </div>


    <div className='rounded-xl h-[500px] shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: "left"}}>Sales By Income Range</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={incomeData}
            dataKey="BuyCount"
            nameKey="IncomeBracket"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label={({ IncomeBracket, percent }) =>
              `${IncomeBracket} ${(percent * 100).toFixed(0)}%`
            }
          >
            {incomeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value} purchases`, "Buy Count"]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      </div>

    </div>
  )
}
