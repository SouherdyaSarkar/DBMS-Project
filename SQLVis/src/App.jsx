import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Sidebar from './components/sidebar'
import Overview from './pages/overview'
import TrendAnalysis from './pages/TrendAnalysis'
import DataReports from './pages/dataReports'
import DatabaseAnalysis from './pages/DatabaseAnalysis'

function App() {

  const [currentActive, setCurrentActive] = useState("Overview");

  const changeCurrentActive = (newActive) => {
    setCurrentActive(newActive);
  }

  const mapActiveToComponent = () => {
    switch(currentActive) {
      case "Overview":
        return <Overview/>;
      case "Trend visualization":
        return <TrendAnalysis/>;
      case "Data Reports":
        return <DataReports/>;
      case "Database Analysis":
        return <DatabaseAnalysis/>;
      default:
        return <Overview/>;
    }
  }

  return (
      <div className='w-[100vw] h-[100vh] bg-red-500 flex flex-col items-center overflow-hidden'>
        <div className='w-full h-[12vh] bg-white shadow-lg z-20'>
          <Navbar/>
        </div>

        <div className='flex flex-grow w-full bg-gray-200 flex-row'>
          <div className='w-1/5 h-full bg-red-500 flex '>
            <Sidebar currentActive={(curActive) => changeCurrentActive(curActive)}/>
          </div>

          <div className='w-4/5 h-[88vh] bg-white flex flex-col overflow-y-scroll'>
            {mapActiveToComponent()}
          </div>
        </div>
      </div>

  )
}

export default App
