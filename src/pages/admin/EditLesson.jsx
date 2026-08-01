import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import API_BASE from "../../config/api";
import LessonForm from "../../components/LessonForm";

export default function EditLesson() {

  const { day } = useParams();

  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadLesson();

  }, []);

  const loadLesson = async () => {

    try {

      const res = await axios.get(
        `${API_BASE}/api/lessons/${day}`
      );

      setLesson(res.data);

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  };


  const updateLesson = async (form, images) => {

  try {

    let wordsImage = form.wordsImage;

    let phrasesImage = form.phrasesImage;

    let conversationImage = form.conversationImage;

    let storyImage = form.storyImage;

    if (
      images.words ||
      images.phrases ||
      images.story
    ) {

      const formData = new FormData();
      if (images.words) {
    formData.append("wordsImage", images.words);
}

if (images.phrases) {
    formData.append("phrasesImage", images.phrases);
}

 if (images.conversation) {
   formData.append("conversationImage", images.conversation);
   }

if (images.story) {
    formData.append("storyImage", images.story);
}

     /* if (images.words)
        formData.append("images", images.words);

      if (images.phrases)
        formData.append("images", images.phrases);

      if (images.story)
        formData.append("images", images.story);
*/
      const uploadRes = await axios.post(

        `${API_BASE}/api/lessons/upload`,

        formData

      );

      wordsImage =
        uploadRes.data.wordsImage || wordsImage;

      phrasesImage =
        uploadRes.data.phrasesImage || phrasesImage;

      conversationImage =
        uploadRes.data.conversationImage || conversationImage;



      storyImage =
        uploadRes.data.storyImage || storyImage;

    }

    await axios.put(

      `${API_BASE}/api/lessons/${lesson._id}`,

      {

        ...form,

        wordsImage,

        phrasesImage,

        conversationImage,

        storyImage

      }

    );

    alert("تم تحديث الدرس");

    navigate("/");

  }

  catch(err){

    console.log(err);

    alert("حدث خطأ");

  }

};

if (loading) {

  return <h2>جاري تحميل الدرس...</h2>;

}

return (

  <LessonForm

    initialData={lesson}

    onSave={updateLesson}

    buttonText="حفظ التعديلات"

  />

);
}