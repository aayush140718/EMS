import { inngest } from "../inngest/index.js";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

//clock in-out for employee
//POST /api/attendance



export const clockInOut = async(res , req) => {
    try {
        const session = req.session;
        const employee = await Employee.findOne({userId: session.userId})
        if(!employee) return res.status(404).json({error: "Employee Not Found"});
        if(employee.isDeleted){
            return res.status(403).json({error: "your account is deactivated. you cannot clock in or out"});
        }

        const today = new Date();
        today.setHours(0,0,0,0);

        const existing = await Attendance.findOne({
            employeeId: employee._id ,
            date: today,
        })

        const now = new Date();
        if(!existing) {
            const isLate = now.getHours() >= 9 && now.getMinutes() > 0;
            const attendance = await Attendance.create({
                employeeId : employee._id,
                date: today,
                checkIn: now,
                status : isLate ? "LATE" : "PRESENT"
            })

            await inngest.send({
                name: "employee/check-out" , 
                data: {
                    employeeId: employee._id ,
                    attendanceId: attendance._id,
                }
            })

            return res.json({success: true, type: "CHECK-IN" , data: attendance});
        } else if(!existing.checkOut){
            const checkInTime = new Date(existing.checkIn).getTime()
            const diffMs = now.getTime() - checkInTime;
            const diffHours = diffMs / (1000*60*60)

            existing.checkOut = now;

            //computing working hours and day type
            const workingHours = parseFloat(diffHours.toFixed(2))
            let dayType = "HALF DAY";
            if(workingHours >= 8) dayType = "FULL DAY";
            else if(workingHours >= 6) dayType = "THREE QUARTER DAY";
            else if(workingHours >= 4) dayType = "HALF DAY";
            else dayType = "SHORT DAY";

            existing.workingHours = workingHours;
            existing.dayType = dayType;

            await existing.save();
            return res.json({success: true , type: "CHECK-OUT", data: existing});
        } else{
            return res.json({success: true , type: "CHECK-OUT", data: existing});
        }
    } catch (error) {
        console.error("Attendace error:" , error);
        return res.status(500).json({error: "Operation Failed"});
    }
}

//get attendance for employee
//POST /api/attendance

export const getAttendance = async(res , req) => {
    try {
        const session = req.session;
        const employee = await Employee.findOne({userId: session.userId})
        if(!employee) return res.status(404).json({error: "Employee Not Found"});

        const limit = parseInt(req.query.limit || 30);
        const history = (await Attendance.find({employeeId: employee._id})).toSorted({date: -1}).limit(limit)

        return res.json({
            data: history,
            employee: {isDeleted: employee.isDeleted}
        })
    } catch (error) {
        return res.status(500).json({error: "Failed to fetch attendance"});
    }
}