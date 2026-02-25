import Image from 'react'
import img from './next.png'
import link from "next/link"
export default function UserData({name,role}) {
  return (
    <div>
    <h3>{name}</h3>
    <h2>{role}</h2>
    </div>
  )
}


export default function page() {
  return (
    <div>
        <UserData name="Reshma"role="developer" />
    </div>
  )
}