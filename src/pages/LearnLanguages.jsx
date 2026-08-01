// pages/LearnLanguages.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE from "../config/api";

import DaysSidebar from "../components/DaysSidebar";
import LessonHeader from "../components/LessonHeader";
import WordsTable from "../components/WordsTable";
import PhrasesTable from "../components/PhrasesTable";
import StorySection from "../components/StorySection";
import ConversationSection from "../components/ConversationSection";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

export default function LearnLanguages() {

  const [days,setDays]=useState([]);

  const [showMenu, setShowMenu] = useState(false);

  const [selectedDay,setSelectedDay]=useState(1);

  const [lesson,setLesson]=useState(null);
  const [language, setLanguage] = useState("all");

  useEffect(()=>{

    loadDays();

  },[]);


  useEffect(()=>{

    loadLesson();

  },[selectedDay]);


  async function loadDays(){

    try{

      const res = await axios.get(
        `${API_BASE}/api/lessons`
      );

      setDays(res.data);

    }catch(err){

      console.log(err);

    }

  }


  async function loadLesson(){

    try{

      const res = await axios.get(
        `${API_BASE}/api/lessons/${selectedDay}`
      );

      setLesson(res.data);
        console.log(res.data);

    }catch(err){

      console.log(err);

    }

  }

  return(

    <div className="learn-page">
      
      <button
  className={`btn-Sidebar ${showMenu ? "open" : ""}`}
  onClick={() => setShowMenu(!showMenu)}
>
  {showMenu ? <FaChevronLeft /> : <FaChevronRight />}
</button>
       {showMenu && ( 
         <DaysSidebar
        days={days}
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}
      />


       )}

     

      <div className="lesson-content">
         

        {
          lesson && (
            <>
              <LessonHeader lesson={lesson}/>
              <div className="language-filter">

  <button
    className={language === "all" ? "active" : ""}
    onClick={() => setLanguage("all")}
  >
    🌍 الكل
  </button>

  <button
    className={language === "arabic" ? "active" : ""}
    onClick={() => setLanguage("arabic")}
  >
    🇸🇦 العربية
  </button>

  <button
    className={language === "spanish" ? "active" : ""}
    onClick={() => setLanguage("spanish")}
  >
    🇪🇸 Español
  </button>

  <button
    className={language === "english" ? "active" : ""}
    onClick={() => setLanguage("english")}
  >
    🇬🇧 English
  </button>

  <button
    className={language === "russian" ? "active" : ""}
    onClick={() => setLanguage("russian")}
  >
    🇷🇺 Русский
  </button>

  <button
    className={language === "pronunciation" ? "active" : ""}
    onClick={() => setLanguage("pronunciation")}
  >
    🗣 النطق
  </button>

</div>

              <WordsTable words={lesson.words}  wordsImage={lesson.wordsImage} language={language}/>

              <PhrasesTable phrases={lesson.phrases}  phrasesImage={lesson.phrasesImage} language={language}/>
              <ConversationSection conversation={lesson.conversation}  conversationImage={lesson.conversationImage} language={language}/>

              <StorySection story={lesson.story}  storyImage={lesson.storyImage} language={language}/>
            </>
          )
        }

      </div>

      <style>
        {
            `
            .learn-page{
display:flex;
position: relative;
gap:30px;
padding:30px;
background:#0f172a;
min-height:100vh;
color:white;
}

.btn-Sidebar{
 position: absolute;
  top: 20px;
  left: 20px;

  width: 46px;
  height: 46px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(30, 41, 59, .9);
  color: #fff;

  border: 1px solid #334155;
  border-radius: 12px;

  cursor: pointer;

  font-size: 18px;

  backdrop-filter: blur(8px);

  box-shadow:
    0 8px 25px rgba(0,0,0,.35),
    inset 0 1px 0 rgba(255,255,255,.05);

  transition: all .25s ease;

  z-index: 1000;
}

.btn-Sidebar:hover{
  background:#2563eb;
  border-color:#2563eb;
  transform:translateY(-2px) scale(1.05);
  box-shadow:0 12px 30px rgba(37,99,235,.4);
}

.btn-Sidebar:active{
  transform:scale(.95);
}

.btn-Sidebar svg{
  font-size:22px;
  transition:transform .3s ease;
}

.btn-Sidebar:hover svg{
  transform:scale(1.15);
}
  .btn-Sidebar.open{
  left: 280px; /* حسب عرض الـ Sidebar */
  transition:left .3s ease;
}

.days-sidebar{
width:260px;
 
}

.day-card{
background:#1e293b;
padding:15px;
margin-bottom:10px;
border-radius:15px;
cursor:pointer;
transition:.3s;
}

.day-card:hover{
background:#334155;
}

.day-card.active{
background:#0284c7;
}

.lesson-content{
flex:1;
}



.language-filter{
display:flex;
flex-wrap:wrap;
gap:12px;
margin:25px 0 35px;
}

.language-filter button{
background:#1e293b;
color:white;
border:none;
padding:12px 22px;
border-radius:12px;
cursor:pointer;
transition:.25s;
font-size:15px;
}

.language-filter button:hover{
background:#334155;
}

.language-filter button.active{
background:#2563eb;
box-shadow:0 0 0 2px rgba(37,99,235,.3);
}



table{
width:100%;
border-collapse:collapse;
margin-top:20px;
margin-bottom:40px;
}

th{
background:#1e293b;
padding:15px;
}

td{
padding:12px;
border-bottom:1px solid #334155;
}

.story-card{
background:#1e293b;
padding:20px;
border-radius:20px;
margin-bottom:20px;
}
img {
 width: 100%;
 }
`
        }
      </style>

    </div>

  );

}