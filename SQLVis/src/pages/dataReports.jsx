import React, { useState, useEffect } from 'react';

export default function DataReports() {
  const [reportData, setReportData] = useState([]);
  const [reportDataByQuantity, setReportDataByQuantity] = useState([]);
  const [reportDataByAvgTime, setReportDataByAvgTime] = useState([]);
  const [reportDataByDefectedCarBuyers, setReportDataByDefectedCarBuyers] = useState([]);

  useEffect(() => {
    fetchTopTwoSales();
    fetchTopTwoSalesByQuantity();
    fetchTopDealersAverageTime();
    fetchDefectedCarBuyers();
  }, []);

  const fetchTopTwoSales = async () => {
    try {
      const response = await fetch('http://localhost:5000/sales/topTwo');
      if (response.ok) {
        const data = await response.json();
        setReportData(data);
      }
    } catch (error) {
      console.error('Error fetching top two sales:', error);
    }
  };

  const fetchTopTwoSalesByQuantity = async () => {
    try {
      const response = await fetch('http://localhost:5000/sales/topTwoQuantity');
      if (response.ok) {
        const data = await response.json();
        setReportDataByQuantity(data);
      }
    } catch (error) {
      console.error('Error fetching top two by quantity:', error);
    }
  };

  const fetchTopDealersAverageTime = async () => {
    try {
      const response = await fetch('http://localhost:5000/topDealersAvgTime');
      if (response.ok) {
        const data = await response.json();
        setReportDataByAvgTime(data);
      }
    } catch (error) {
      console.error('Error fetching dealer average time:', error);
    }
  };

  const fetchDefectedCarBuyers = async () => {
    try {
      const response = await fetch('http://localhost:5000/defectedCarBuyers');
      if (response.ok) {
        const data = await response.json();
        setReportDataByDefectedCarBuyers(data);
      }
    } catch (error) {
      console.error('Error fetching defected car buyers:', error);
    }
  };

  return (
    <div className="w-full h-full grid grid-cols-2 justify-center p-12 gap-6">

      {/* ================= Top Two by Amount ================= */}
      <div className="rounded-xl shadow-md h-[250px] p-6 flex flex-col justify-center">
        <h2 className="text-lg mb-6 font-semibold text-left">Top Two Sales by Amount</h2>
        {reportData.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-4 py-2 border-b">Sale Year</th>
                  <th className="px-4 py-2 border-b">Brand</th>
                  <th className="px-4 py-2 border-b">Total Amount ($)</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b">{row.SaleYear}</td>
                    <td className="px-4 py-2 border-b font-medium">{row.BrandName}</td>
                    <td className="px-4 py-2 border-b">
                      ${parseFloat(row.TotalSaleAmount).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">Loading top two sales...</p>
        )}
      </div>

      {/* ================= Top Two by Quantity ================= */}
      <div className="rounded-xl shadow-md h-[250px] p-6 flex flex-col justify-center">
        <h2 className="text-lg mb-6 font-semibold text-left">Top Two Sales by Quantity</h2>
        {reportDataByQuantity.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-4 py-2 border-b">Sale Year</th>
                  <th className="px-4 py-2 border-b">Brand</th>
                  <th className="px-4 py-2 border-b">Units Sold</th>
                </tr>
              </thead>
              <tbody>
                {reportDataByQuantity.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b">{row.SaleYear}</td>
                    <td className="px-4 py-2 border-b font-medium">{row.BrandName}</td>
                    <td className="px-4 py-2 border-b">{row.TotalUnitsSold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">Loading top two by quantity...</p>
        )}
      </div>

      {/* ================= Dealer Average Time ================= */}
      <div className="rounded-xl shadow-md p-6 flex flex-col justify-center col-span-2">
        <h2 className="text-lg mb-6 font-semibold text-left">Dealer Average Inventory Time</h2>
        {reportDataByAvgTime.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-4 py-2 border-b">Dealer ID</th>
                  <th className="px-4 py-2 border-b">Dealer Name</th>
                  <th className="px-4 py-2 border-b">Avg Days in Inventory</th>
                </tr>
              </thead>
              <tbody>
                {reportDataByAvgTime.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b">{row.DEALER_ID}</td>
                    <td className="px-4 py-2 border-b font-medium">{row.DealerName}</td>
                    <td className="px-4 py-2 border-b">
                      {parseFloat(row.AvgDaysInInventory).toFixed(2)} days
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">Loading dealer data...</p>
        )}
      </div>

      {/* ================= Defected Car Buyer Data ================= */}
      <div className="rounded-xl shadow-md p-6 flex flex-col justify-center col-span-2">
        <h2 className="text-lg mb-6 font-semibold text-left">Defected Car Buyer Data</h2>
        {reportDataByDefectedCarBuyers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-4 py-2 border-b">Model ID</th>
                  <th className="px-4 py-2 border-b">Customer Name</th>
                  <th className="px-4 py-2 border-b">Car VIN</th>
                </tr>
              </thead>
              <tbody>
                {reportDataByDefectedCarBuyers.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b">{row.DEFECTED_MODEL}</td>
                    <td className="px-4 py-2 border-b font-medium">{row.CUSTOMER_NAME}</td>
                    <td className="px-4 py-2 border-b">{row.DEFECTED_CAR_ID}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">Loading defected car buyer data...</p>
        )}
      </div>
    </div>
  );
}
