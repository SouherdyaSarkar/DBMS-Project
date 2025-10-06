import React, { useEffect } from 'react'
import { useState } from 'react';

export default function Sidebar(props) {

    const [active, setActive] = useState("Overview");

    useEffect(() => {
        props.currentActive(active);
        console.log(active);
    }, [active]);

    const services = [
        "Overview",
        "Trend visualization",
        "Data Reports",
        "Database Analysis",
        "Settings"
    ];

    return (
    <div className='bg-red-800 w-full py-6 flex flex-col'>
        {services.map((service) => (
            <div className={`w-full h-10 px-10 py-8 my-2 text-[1.3rem] text-white 
            flex font-semibold items-center ${active === service ? 'bg-red-900' : 'bg-none'} 
            hover:bg-red-900 cursor-pointer cursor-pointer`}
            onClick={() => setActive(service)}
            key={service}
            >
                {service}
            </div>
        ))}
    </div>
  )
}
