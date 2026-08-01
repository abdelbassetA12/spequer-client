// components/DaysSidebar.jsx

export default function DaysSidebar({

days,
selectedDay,
setSelectedDay

}){

return(

<div className="days-sidebar">

<h2>
30 يوماً
</h2>

{
days.map(day=>(

<div
key={day.day}
className={
selectedDay===day.day
?
"day-card active"
:
"day-card"
}
onClick={()=>
setSelectedDay(day.day)
}
>

<div>

اليوم {day.day}

</div>

<small>

{day.topic}

</small>

</div>

))
}

</div>

);

}