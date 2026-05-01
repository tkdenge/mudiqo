import React from 'react'
import '@/assets/styles/globals.css'

export const metadata = {
  title: "Mudiqo",
  description: "Find your dream property"
};

const MainLayout = ({children}) => {
  return (
    <html lang='en'>
      <body>
        <div>{children}</div>
      </body>
    </html>
    
  )
}

export default MainLayout;