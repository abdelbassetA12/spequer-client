import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE from "../config/api";
import { useNavigate } from "react-router-dom";

export default function LessonsList() {

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {

    try {

      const res = await axios.get(
        `${API_BASE}/api/lessons`
      );

      setLessons(res.data);

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  };
  const deleteLesson = async (id) => {
  const confirmDelete = window.confirm(
    "هل أنت متأكد من حذف هذا الدرس؟"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(`${API_BASE}/api/lessons/${id}`);

    // حذف الدرس من القائمة مباشرة بدون إعادة تحميل الصفحة
    setLessons((prev) => prev.filter((lesson) => lesson._id !== id));

     
  } catch (err) {
    console.error(err);
    alert("حدث خطأ أثناء حذف الدرس");
  }
};

  if (loading) {
    return <h2>جاري تحميل الدروس...</h2>;
  }

  return (

    <div className="lessons-page">

      <h1>إدارة الدروس</h1>

      <table>

        <thead>

          <tr>

            <th>اليوم</th>

            <th>العنوان</th>

            <th>الكلمات</th>

            <th>العبارات</th>

            <th>القصة</th>

            <th>تعديل</th>

            <th>حذف</th>

          </tr>

        </thead>

        <tbody>

          {
            lessons.map((lesson) => (

              <tr key={lesson._id}>

                <td>{lesson.day}</td>

                <td>{lesson.topic}</td>

                <td>{lesson.words.length}</td>

                <td>{lesson.phrases.length}</td>

                <td>
                  {lesson.story?.ar ? "✅" : "❌"}
                </td>

                <td>

                  <button
  onClick={() =>
    navigate(`/admin/lessons/edit/${lesson.day}`)
  }
>
  تعديل
</button>

                </td>

                <td>

                  <button
        className="btn btn-danger"
        onClick={() => deleteLesson(lesson._id)}
      >
        حذف
      </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  );

}