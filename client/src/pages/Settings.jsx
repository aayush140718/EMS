import { useEffect, useState } from "react"
import {dummyProfileData} from '../assets/assets'
import Loading from "../components/Loading"
import {Lock} from 'lucide-react'
import ProfileForm from "../components/ProfileForm"
import ChangePassowordModal from "../components/ChangePasswordModal"


const Settings = () => {
  const [profile , setProfile] = useState(null)
  const [loading , setLoading] = useState(true) 
  const [showPasswordModal , setShowPasswordModal] = useState(false)

  const fetchProfile = async () => {
    setProfile(dummyProfileData)
     setTimeout(() => {
      setLoading(false)
    } , 1000);
  }

  useEffect(()=>{
    fetchProfile()
  },[])

  if(loading) return <Loading />

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">SETTINGS</h1>
        <p className="page-subtitle">Manage Your Account and Preferences</p>
      </div>

      {profile && <ProfileForm initialData={profile} onSuccess={fetchProfile} />}

      {/*change password trigger*/}

      <div className=" card max-w-md p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-100 rounded-lg">
            <Lock className="h-5 w-5 text-slate-600" />
          </div>
          <div>
            <p className="font-medium text-slate-900">Password</p>
            <p className="text-sm text-slate-500">Update Your Account Password</p>
          </div>
        </div>
        <button onClick={()=>setShowPasswordModal(true)} className="btn-secondary text-sm">
          Change 
        </button>
      </div>
        <ChangePassowordModal open={showPasswordModal} onclose={()=> setShowPasswordModal(false)}/>
    </div>
  )
}

export default Settings