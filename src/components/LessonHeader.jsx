export default function LessonHeader({lesson}){

return(

<div className="lesson-header">

<h1>

اليوم {lesson.day}

</h1>

<h2>

{lesson.topic}

</h2>

</div>

);

}