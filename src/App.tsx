
import { useEffect, useState } from 'react';
import Card from './components/Card'
// import Count1 from './components/count1'
interface GithubUser{
  id:number,
  login:string,
  avatar_url:string,
  type:string
}

function App() {
  const [users,setUsers]=useState<GithubUser[]>([]);

  useEffect(()=>{
    response();
  },[])

  const response=async ()=>{
    const data=await fetch("https://api.github.com/users");
    const json=await data.json();
    setUsers(json);
  }

  return (
    <>
      {/* <Count1/> */}
      <div className='card-details'>

        {users.map((user)=>(
          <Card key={user.id}
                name={user.login}
                id={user.id}
                avatar={user.avatar_url}
                type={user.type}
                />
        ))}  
      </div>
    </>
  )
}

export default App
