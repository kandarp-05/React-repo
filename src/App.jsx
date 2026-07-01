import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users=[
    {color:"royalblue", img:"https://images.unsplash.com/photo-1762341120638-b5b9358ef571?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODV8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHwy",intro:"", tag:"Satisfied"},
    {color:"crimson", img:"https://images.unsplash.com/photo-1771054244002-4445dc1da2eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMzfHx3b3JraW5nJTIwcHJvZmVzc2lvbmFsfGVufDB8MXwwfHx8Mg%3D%3D",intro:"", tag:"Underserved"},
    {color:"pink", img:"https://plus.unsplash.com/premium_photo-1674055047782-76ccc87a1110?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHww",intro:"", tag:"Underbanked"},
    {color:"darkcyan", img:"https://plus.unsplash.com/premium_photo-1661583687357-f047d7f7b399?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHww",intro:"", tag:"Satisfied"}
  ]
  return (
    <div>
        <Section1 users={users} />
        <Section2/>
    </div>
  )
}

export default App