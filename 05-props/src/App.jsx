import React from 'react' 
import Card from './components/Card'
const App = () => {
  return (
    <div className='parent'>
   
        <Card user = 'Atul' age={25} img='https://plus.unsplash.com/premium_photo-1796936466402-3a4412ac0647?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
        <Card user = 'Aditya' age={26} img ="https://images.unsplash.com/photo-1793014920467-80f3d066d8de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>

        <Card user ='Harsh' age = {20} img='https://images.unsplash.com/photo-1796968178022-6438e18545f7?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
        
      </div>
  )
}
export default App