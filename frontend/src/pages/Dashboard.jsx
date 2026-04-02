import Navbar from "../components/Navbar"
import Slidebar from "../components/Slidebar"

const Dashboard = () => {
  return (
    <div className='flex'>
        <Slidebar/>
        <div className='h-full  flex flex-col'>
          <Navbar/>
          <div className=''>
            <h1 className='text-2xl font-bold'>Dashboard</h1>
          </div>
        </div>
    </div>
  )
}

export default Dashboard