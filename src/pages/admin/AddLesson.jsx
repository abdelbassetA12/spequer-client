import { useNavigate } from "react-router-dom";
import axios from "axios";

import API_BASE from "../../config/api";
import LessonForm from "../../components/LessonForm";

export default function AddLesson() {

  const navigate = useNavigate();

  const saveLesson = async (form, images) => {

    try {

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

     /* if (images.words) {
        formData.append("images", images.words);
      }

      if (images.phrases) {
        formData.append("images", images.phrases);
      }

      if (images.story) {
        formData.append("images", images.story);
      }
        */

      const uploadRes = await axios.post(
        `${API_BASE}/api/lessons/upload`,
        formData
      );

      await axios.post(
        `${API_BASE}/api/lessons`,
        {
          ...form,

          day: Number(form.day),

          wordsImage: uploadRes.data.wordsImage,

          phrasesImage: uploadRes.data.phrasesImage,
          
          conversationImage: uploadRes.data.conversationImage,

          storyImage: uploadRes.data.storyImage
        }
      );

      alert("تم إنشاء الدرس");

      navigate("/");

    }

    catch(err){

      console.log(err);

      alert("حدث خطأ");

    }

  };

  return (

    <LessonForm

      onSave={saveLesson}

      buttonText="حفظ الدرس"

    />

  );

}