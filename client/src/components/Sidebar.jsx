import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { dummyProfileData } from "../assets/assets";
import { Menu, User, X, UserIcon, LayoutGridIcon, CalendarIcon, FileTextIcon, DollarSignIcon, SettingsIcon, ChevronRightIcon, LogOutIcon } from "lucide-react";



const Sidebar = () => {
    const { pathname } = useLocation()
    const [userName , setUserName] = useState("")
    const [mobileOpen , setMobileOpen] = useState(false)

    useEffect(() => {
        setUserName(dummyProfileData.firstName + " " + dummyProfileData.lastName)
    }, [])

    //CLOSE MOBILE SIDEBAR

    useEffect(() => {
       setMobileOpen(false)
    }, [pathname])

    const role = "" || "EMPLOYEE";

    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutGridIcon },
        role === "ADMIN" ?
        { name: "Employees", path: "/employees", icon: UserIcon }:
        { name: "Attendance", path: "/attendance", icon: CalendarIcon },
        { name: "Leave", path: "/leave", icon: FileTextIcon },
        { name: "Payslips", path: "/payslips", icon: DollarSignIcon },
        { name: "Settings", path: "/settings", icon: SettingsIcon },
    ]

    const handleLogout = () => {
        window.location.href = "/login"
    }

    const sidebarContent = (
        <>
            {/*brand header*/}
            <div className="px-5 pt-6 pb-5 border-b border-white/6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3"> 
                        <UserIcon className="text-white size-7" />
                        <div>
                        <p className="font-semibold text-[13px] text-white tracking-wide">EMS </p>
                        <p className="text-[11px] text-slate-500 font-medium">Management System</p>
                        </div>
                    </div>
                    {/*close button for mobile*/}
                    <button onClick={() => setMobileOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-1">
                        <X size={20} />
                    </button>
                </div>
            </div>

            {/*user info*/}
            {userName && (
                <div className="mx-3 mt-4 mb-1 p-3 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-md">
                            <span className="text-slate-400 text-xs font-semibold">
                                {userName.split(" ").map(n => n[0]).join("").toUpperCase()}
                            </span>
                        </div>
                        <div className="min-w-0">
                            <p className="text-[13px] font-medium text-slate-200 truncate">{userName}</p>
                            <p className="text-[11px] text-slate-500 truncate">{role == "ADMIN" ? "Administrator" : "Employee"}</p>
                        </div>
                    </div>
                </div>
            )}
            
            {/*nsection label*/}
            <div className="pt-5 pb-2 px-5">
                <p className="text-[11px] tracking-wider text-slate-500/80 font-semibold uppercase"> NAVIGATION </p>
            </div>

            {/*navigation links*/}
            <div className="flex-1 px-3 space-y-1.5 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.path)
                    return(
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`group relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-[13px] font-medium 
                                    transition-all duration-200 ${isActive ? "bg-indigo-500/15 text-indigo-300 shadow-sm" : "text-slate-300 hover:text-white hover:bg-white/5"  
                                    }`}
                            >
                             {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full bg-indigo-500" />
                             )}

                             <item.icon
                                className={` hover:translate-x-1 w-5 h-5 shrink-0 transition-all ${isActive ? "text-indigo-300" : "text-slate-400 group-hover:text-white"}`}
                             />

                             <span className="flex-1">{item.name}</span>

                            {isActive && (
                                <ChevronRightIcon className="w-3.5 h-3.5 text-indigo-500/50" />
                            )}
                        </Link>
                    )
                })}
            </div>
            
            {/*logout*/}  
            <div className="text-slate-300 hover:text-white font-medium">
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 hover:text-zinc-500 hover:bg-white/5 transition-all duration-200">
                    <LogOutIcon  className="w-5 h-5 text-slate-600 group-hover:text-white"/>
                    <span>Logout</span>
                </button>
            </div>
        </>
    )

    return (
        <>
            {/*hamburhger button*/}
            <button onClick={()=> setMobileOpen(true)} 
            className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-lg shadow-lg border border-white/10">
                <Menu size={20}/>
            </button>

            {/*overlay*/}
            {mobileOpen && 
                <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)}/>
            }

            {/*sidebar - desktop*/}
            <aside className="hidden lg:flex flex-col h-full w-64 bg-linear-to-b from-slate-900 via-slate-900 text-white
            shrink-0 border-r border-white/4">
                {sidebarContent}
            </aside>

            {/*sidebar - mobile*/}
            <aside className={`fixed lg:hidden inset-y-0 left-0 z-50 w-64 bg-linear-to-b from-slate-900 via-slate-900 text-white
            transform ${mobileOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out`}>
                {sidebarContent}
            </aside>
        </>
    )
}

export default Sidebar