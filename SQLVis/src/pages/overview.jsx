import React from 'react'

export default function Overview() {
  return (
    <div className='flex w-full h-full px-24 items-center'>
    <div>
        <h1 className='text-[2rem] mb-8 font-bold text-red-800'>DBMS Laboratory Project - SQL Visualization tool</h1>
        <p className='text-xl'>This is the laboratory project for the given{' '} 
        <strong>Automobile Database</strong> 
        {' '}problem statement.</p>
        <p className='text-xl'>Submitted by : <strong>Souherdya Sarkar</strong></p>
        <p className='text-xl'>Department : <strong>CSE(IoTCSBT)</strong></p>
        <p className='text-xl mb-8'>
        Enrollment no. : <strong>12023052017037</strong>
        </p>

        <p className='text-gray-500'>
          Developed using React.js and Tailwind CSS for frontend and Node.js with Express.js 
          for backend.
        </p>
        <p className='mb-4 text-gray-500'>
          The database is built using {' '}<strong>Oracle MySQL</strong> and data management has been done using 
          {' '}<strong>Oracle SQL Workbench.</strong>
        </p>
        
         <p>
          Backend running on port : <span className='text-gray-400 font-bold'>5000</span>
        </p>

        <p>
          Database currently in status : <span className='text-green-600 font-bold'>Active</span>
        </p>
       
        <p>
          Database listening to port : <span className='text-gray-400 font-bold'>3316</span>
        </p>
    </div>
    </div>
  )
}
