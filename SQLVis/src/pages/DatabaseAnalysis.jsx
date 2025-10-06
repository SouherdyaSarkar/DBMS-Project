import React, { useState, useEffect } from 'react';

export default function DatabaseAnalysis() {
  const [companys, setCompanys] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetchCompanies();
    fetchVehicles();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await fetch('http://localhost:5000/companys', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        const data = await response.json();
        console.log('Companies:', data);
        setCompanys(data);
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const fetchVehicles = async () => {
    try {
      const response = await fetch('http://localhost:5000/vehicle', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        const data = await response.json();
        console.log('Vehicles:', data);
        setVehicles(data);
      }
    } catch (error) {
      console.error('Error fetching vehicles:', error);
    }
  };

  return (
    <div className='w-full h-full grid grid-cols-1 justify-center p-12 gap-6'>

      {/* ================= Company Table ================= */}
      <div className='rounded-xl shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: 'left' }}>Company Table</h2>
        {companys.length > 0 ? (
          <div className='overflow-x-auto'>
            <table className='min-w-full border border-gray-200 rounded-lg'>
              <thead>
                <tr className='bg-gray-100 text-left'>
                  <th className='px-4 py-2 border-b border-gray-200'>Company ID</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Name</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Country</th>
                </tr>
              </thead>
              <tbody>
                {companys.map((row, index) => (
                  <tr key={index} className='hover:bg-gray-50'>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.COMPANY_ID}</td>
                    <td className='px-4 py-2 border-b border-gray-200 font-medium'>{row.NAME}</td>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.COUNTRY}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className='text-gray-500'>Loading company data...</p>
        )}
      </div>

      {/* ================= Vehicle Table ================= */}
      <div className='rounded-xl shadow-md p-6 flex flex-col justify-center'>
        <h2 className='text-lg mb-6 font-semibold' style={{ textAlign: 'left' }}>Vehicle Table</h2>
        {vehicles.length > 0 ? (
          <div className='overflow-x-auto'>
            <table className='min-w-full border border-gray-200 rounded-lg'>
              <thead>
                <tr className='bg-gray-100 text-left'>
                  <th className='px-4 py-2 border-b border-gray-200'>VIN</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Model ID</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Color</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Engine</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Transmission</th>
                  <th className='px-4 py-2 border-b border-gray-200'>Plant ID</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((row, index) => (
                  <tr key={index} className='hover:bg-gray-50'>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.VIN}</td>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.MODEL_ID}</td>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.COLOR}</td>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.ENGINE}</td>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.TRANSMISSION}</td>
                    <td className='px-4 py-2 border-b border-gray-200'>{row.PLANT_ID}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className='text-gray-500'>Loading vehicle data...</p>
        )}
      </div>
    </div>
  );
}
