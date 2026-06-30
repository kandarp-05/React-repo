import React from 'react'
import Card from './components/Card'



const data=[
  {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2_HzZM4BDThGrkApu4_U0K1cdofBJiIPHIGBjzIPphg&s=10",
    "company": "Amazon",
    "time": "5 days ago",
    "role": "Senior UI/UX Designer",
    "label1": "Part-Time",
    "label2": "Senior Level",
    "rate": "$120/hr",
    "location": "Mumbai, India"
  },
  {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIqBCl92-9ug8ad3PHtsqtNUKg7qhSw-zZBAyfDhu2rQ&s=10",
    "company": "Google",
    "time": "30 days ago",
    "role": "Graphic Designer",
    "label1": "Part-Time",
    "label2": "Flexible Schedule",
    "rate": "$150-220k",
    "location": "Kochi, India"
  },
  {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIHAbI9wV050iIPqlITWYIKx4OxhRcV-E7QrPQMl20yw&s=10",
    "company": "Dribbble",
    "time": "18 days ago",
    "role": "Senior Motion Designer",
    "label1": "Contract",
    "label2": "Remote",
    "rate": "$85/hr",
    "location": "Chennai, India"
  },
  {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSebpk8AZpGklpMqMbMCXQpWGixkL-liIf5zJyvzhaYsg&s=10",
    "company": "Figma",
    "time": "5 days ago",
    "role": "UX Designer",
    "label1": "Full-Time",
    "label2": "In office",
    "rate": "$200-250k",
    "location": "Bangalore, India"
  },
  {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRP1908A5HP__jdriC0QnEYBo83RaR2HMlvEXcmMtCDg&s=10",
    "company": "Airbnb",
    "time": "5 days ago",
    "role": "Junior UI/UX Designer",
    "label1": "Contract",
    "label2": "Remote",
    "rate": "$100/hr",
    "location": "Delhi, India"
  },
  {
    "img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQGmEjXZmsB-2HC5di5yBrBEs5LVzcG4KaBs97EndWaA&s",
    "company": "Apple",
    "time": "5 days ago",
    "role": "Graphic Designer",
    "label1": "Full-Time",
    "label2": "Flexible Schedule",
    "rate": "$85-120k",
    "location": "Kerala, India"
  }
]
const App = () => {
  return (
    <div className='parent'>
      {data.map(function(item){
        return <Card img={item.img} company={item.company} time={item.time} role={item.role} label1={item.label1} label2={item.label2} rate={item.rate} location={item.location}/>
      })}
    </div>
  )
}

export default App