import React,{use, useEffect, useState} from "react";
import { supabase } from "./createClient";

const App = () => {

  const [attendance_log, setAttendanceLog] = useState([]);
  console.log(attendance_log)

  useEffect(() => {
    fetchAttendanceLog();
  }, []);

  async function fetchAttendanceLog(){
    const {data} = await supabase
    .from("attendance_log")
    .select("*");
    setAttendanceLog(data);
  }

  return (
    <div>App</div>
  )
  }

  export default App;