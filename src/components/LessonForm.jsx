import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE from "../config/api";

export default function LessonForm({

  initialData,

  onSave,

  buttonText

}) {

  const emptyItem = {
    arabic: "",
    spanish: "",
    english: "",
    russian: "",
    pronunciation: ""
  };
  const [images,setImages]=useState({

words:null,
phrases:null,
conversation:null,
story:null

});

  const [form, setForm] = useState(

initialData || {

day:"",

topic:"",

wordsImage:"",

phrasesImage:"",

conversationImage: "",

storyImage:"",

words:[{...emptyItem}],

phrases:[{...emptyItem}],
conversation: [
  {
    speaker: "A",
    ...emptyItem
  }
],

story:{

ar:"",

es:"",

en:"",

ru:"",

pron:""

}

}

);
useEffect(() => {

  if (initialData) {

    setForm(initialData);

  }

}, [initialData]);
  const [bulkWords, setBulkWords] = useState({
  arabic: "",
  spanish: "",
  english: "",
  russian: "",
  pronunciation: ""
});

const [bulkPhrases, setBulkPhrases] = useState({
  arabic: "",
  spanish: "",
  english: "",
  russian: "",
  pronunciation: ""
});

const [bulkConversation, setBulkConversation] = useState({
  speaker: "",
  arabic: "",
  spanish: "",
  english: "",
  russian: "",
  pronunciation: ""
});

  // =====================
  // WORDS
  // =====================

  const addWord = () => {
    setForm({
      ...form,
      words: [
        ...form.words,
        { ...emptyItem }
      ]
    });
  };

  const updateWord = (index, field, value) => {

    const words = [...form.words];

    words[index][field] = value;

    setForm({
      ...form,
      words
    });

  };

  const removeWord = (index) => {

    const words = [...form.words];

    words.splice(index, 1);

    setForm({
      ...form,
      words
    });

  };

  // =====================
  // PHRASES
  // =====================

  const addPhrase = () => {

    setForm({
      ...form,
      phrases: [
        ...form.phrases,
        { ...emptyItem }
      ]
    });

  };

  const updatePhrase = (index, field, value) => {

    const phrases = [...form.phrases];

    phrases[index][field] = value;

    setForm({
      ...form,
      phrases
    });

  };

  const removePhrase = (index) => {

    const phrases = [...form.phrases];

    phrases.splice(index, 1);

    setForm({
      ...form,
      phrases
    });

  };


    const addConversation = () => {
  setForm({
    ...form,
    conversation: [
      ...form.conversation,
      {
        speaker: "A",
        ...emptyItem
      }
    ]
  });
};

const updateConversation = (index, field, value) => {
  const conversation = [...form.conversation];

  conversation[index][field] = value;

  setForm({
    ...form,
    conversation
  });
};

const removeConversation = (index) => {
  const conversation = [...form.conversation];

  conversation.splice(index, 1);

  setForm({
    ...form,
    conversation
  });
};



  // =====================
  // SAVE
  // =====================
 
/*
  const saveLesson = async () => {

    try {
    
      await axios.post(
        `${API_BASE}/api/lessons`,
        {
          ...form,
          day: Number(form.day)
        }
      );

      alert("تم حفظ الدرس");

    } catch (err) {

      console.log(err);

      alert("خطأ أثناء الحفظ");

    }

  };
  */


  const addBulkWords = () => {

  const arabic = bulkWords.arabic.split(",");
  const spanish = bulkWords.spanish.split(",");
  const english = bulkWords.english.split(",");
  const russian = bulkWords.russian.split(",");
  const pronunciation = bulkWords.pronunciation.split(",");

  const newWords = [];

  for (let i = 0; i < arabic.length; i++) {

    newWords.push({
      arabic: arabic[i]?.trim() || "",
      spanish: spanish[i]?.trim() || "",
      english: english[i]?.trim() || "",
      russian: russian[i]?.trim() || "",
      pronunciation: pronunciation[i]?.trim() || ""
    });

  }

  setForm({
    ...form,
    words: [...form.words, ...newWords]
  });

  setBulkWords({
    arabic: "",
    spanish: "",
    english: "",
    russian: "",
    pronunciation: ""
  });

};
const addBulkPhrases = () => {

  const arabic = bulkPhrases.arabic.split(",");
  const spanish = bulkPhrases.spanish.split(",");
  const english = bulkPhrases.english.split(",");
  const russian = bulkPhrases.russian.split(",");
  const pronunciation = bulkPhrases.pronunciation.split(",");

  const newPhrases = [];

  for (let i = 0; i < arabic.length; i++) {

    newPhrases.push({
      arabic: arabic[i]?.trim() || "",
      spanish: spanish[i]?.trim() || "",
      english: english[i]?.trim() || "",
      russian: russian[i]?.trim() || "",
      pronunciation: pronunciation[i]?.trim() || ""
    });

  }

  setForm({
    ...form,
    phrases: [...form.phrases, ...newPhrases]
  });

  setBulkPhrases({
    arabic: "",
    spanish: "",
    english: "",
    russian: "",
    pronunciation: ""
  });

};

const addBulkConversation = () => {

  const speaker = bulkConversation.speaker.split(",");
  const arabic = bulkConversation.arabic.split(",");
  const spanish = bulkConversation.spanish.split(",");
  const english = bulkConversation.english.split(",");
  const russian = bulkConversation.russian.split(",");
  const pronunciation = bulkConversation.pronunciation.split(",");

  const rows = [];

  for (let i = 0; i < arabic.length; i++) {

    rows.push({
      speaker: speaker[i]?.trim() || "A",
      arabic: arabic[i]?.trim() || "",
      spanish: spanish[i]?.trim() || "",
      english: english[i]?.trim() || "",
      russian: russian[i]?.trim() || "",
      pronunciation: pronunciation[i]?.trim() || ""
    });

  }

  setForm({
    ...form,
    conversation: [
      ...form.conversation,
      ...rows
    ]
  });

  setBulkConversation({
    speaker: "",
    arabic: "",
    spanish: "",
    english: "",
    russian: "",
    pronunciation: ""
  });

};

 
return (
  <div className="lesson-page">
    <div className="lesson-header">
      <h1 className="lesson-title">إضافة درس جديد</h1>
      <p className="lesson-subtitle">
        قم بإضافة معلومات الدرس والكلمات والعبارات والقصة بشكل منظم واحترافي
      </p>
    </div>

    
    <section className="lesson-section">
      <div className="section-top">
        <div>
          <h2 className="section-title">معلومات الدرس</h2>
          <p className="section-desc">أدخل اليوم وعنوان الدرس</p>
        </div>
      </div>

      <div className="form-grid">
        <div className="field">
          <label>اليوم</label>
          <input
            className="input"
            type="number"
            placeholder="مثال: 1"
            value={form.day}
            onChange={(e) =>
              setForm({
                ...form,
                day: e.target.value
              })
            }
          />
        </div>

        <div className="field">
          <label>عنوان الدرس</label>
          <input
            className="input"
            placeholder="مثال: التحيات الأساسية"
            value={form.topic}
            onChange={(e) =>
              setForm({
                ...form,
                topic: e.target.value
              })
            }
          />
        </div>
      </div>
    </section>

   
    <section className="lesson-section">
      <div className="section-top">
        <div>
          <h2 className="section-title">الكلمات</h2>
          <p className="section-desc">أضف الكلمات بشكل فردي أو دفعة واحدة</p>
        </div>
      </div>

      <div className="bulk-box">
        <h3 className="bulk-title">إضافة كلمات متعددة</h3>

        <div className="bulk-grid">
          <input
            className="input"
            placeholder="العربية"
            value={bulkWords.arabic}
            onChange={(e) =>
              setBulkWords({
                ...bulkWords,
                arabic: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="الإسبانية"
            value={bulkWords.spanish}
            onChange={(e) =>
              setBulkWords({
                ...bulkWords,
                spanish: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="الإنجليزية"
            value={bulkWords.english}
            onChange={(e) =>
              setBulkWords({
                ...bulkWords,
                english: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="الروسية"
            value={bulkWords.russian}
            onChange={(e) =>
              setBulkWords({
                ...bulkWords,
                russian: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="النطق"
            value={bulkWords.pronunciation}
            onChange={(e) =>
              setBulkWords({
                ...bulkWords,
                pronunciation: e.target.value
              })
            }
          />
        </div>

        <div className="bulk-actions">
          <button className="btn btn-primary" onClick={addBulkWords}>
            إضافة جميع الكلمات
          </button>
          <button className="btn btn-secondary" onClick={addWord}>
            + إضافة كلمة واحدة
          </button>
        </div>
      </div>

      <div className="items-list">
        {form.words.length === 0 ? (
          <div className="empty-note">لا توجد كلمات مضافة بعد</div>
        ) : (
          form.words.map((word, index) => (
            <div className="item-card" key={index}>
              <div className="item-head">
                <div className="item-title">كلمة #{index + 1}</div>
              </div>

              <div className="item-grid">
                <input
                  className="input"
                  placeholder="العربية"
                  value={word.arabic}
                  onChange={(e) => updateWord(index, "arabic", e.target.value)}
                />

                <input
                  className="input"
                  placeholder="الإسبانية"
                  value={word.spanish}
                  onChange={(e) => updateWord(index, "spanish", e.target.value)}
                />

                <input
                  className="input"
                  placeholder="الإنجليزية"
                  value={word.english}
                  onChange={(e) => updateWord(index, "english", e.target.value)}
                />

                <input
                  className="input"
                  placeholder="الروسية"
                  value={word.russian}
                  onChange={(e) => updateWord(index, "russian", e.target.value)}
                />

                <input
                  className="input"
                  placeholder="النطق"
                  value={word.pronunciation}
                  onChange={(e) =>
                    updateWord(index, "pronunciation", e.target.value)
                  }
                />
              </div>

              <div className="item-actions">
                <button
                  className="btn btn-danger"
                  onClick={() => removeWord(index)}
                >
                  حذف
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="section-divider" />

      <div className="file-box">
        <div className="file-box-title">صورة الكلمات</div>
        {

form.wordsImage && (

<img

src={form.wordsImage}

style={{

width:220,

borderRadius:10,

marginBottom:15

}}

/>

)

}


        <input
          className="file-input"
          type="file"
          onChange={(e) =>
            setImages({
              ...images,
              words: e.target.files[0]
            })
          }
        />
      </div>
    </section>

    
    <section className="lesson-section">
      <div className="section-top">
        <div>
          <h2 className="section-title">العبارات</h2>
          <p className="section-desc">أضف العبارات بشكل فردي أو دفعة واحدة</p>
        </div>
      </div>

      <div className="bulk-box">
        <h3 className="bulk-title">إضافة عبارات متعددة</h3>

        <div className="bulk-grid">
          <input
            className="input"
            placeholder="العربية"
            value={bulkPhrases.arabic}
            onChange={(e) =>
              setBulkPhrases({
                ...bulkPhrases,
                arabic: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="الإسبانية"
            value={bulkPhrases.spanish}
            onChange={(e) =>
              setBulkPhrases({
                ...bulkPhrases,
                spanish: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="الإنجليزية"
            value={bulkPhrases.english}
            onChange={(e) =>
              setBulkPhrases({
                ...bulkPhrases,
                english: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="الروسية"
            value={bulkPhrases.russian}
            onChange={(e) =>
              setBulkPhrases({
                ...bulkPhrases,
                russian: e.target.value
              })
            }
          />

          <input
            className="input"
            placeholder="النطق"
            value={bulkPhrases.pronunciation}
            onChange={(e) =>
              setBulkPhrases({
                ...bulkPhrases,
                pronunciation: e.target.value
              })
            }
          />
        </div>

        <div className="bulk-actions">
          <button className="btn btn-primary" onClick={addBulkPhrases}>
            إضافة جميع العبارات
          </button>
          <button className="btn btn-secondary" onClick={addPhrase}>
            + إضافة عبارة واحدة
          </button>
        </div>
      </div>

      <div className="items-list">
        {form.phrases.length === 0 ? (
          <div className="empty-note">لا توجد عبارات مضافة بعد</div>
        ) : (
          form.phrases.map((phrase, index) => (
            <div className="item-card" key={index}>
              <div className="item-head">
                <div className="item-title">عبارة #{index + 1}</div>
              </div>

              <div className="item-grid">
                <input
                  className="input"
                  placeholder="العربية"
                  value={phrase.arabic}
                  onChange={(e) =>
                    updatePhrase(index, "arabic", e.target.value)
                  }
                />

                <input
                  className="input"
                  placeholder="الإسبانية"
                  value={phrase.spanish}
                  onChange={(e) =>
                    updatePhrase(index, "spanish", e.target.value)
                  }
                />

                <input
                  className="input"
                  placeholder="الإنجليزية"
                  value={phrase.english}
                  onChange={(e) =>
                    updatePhrase(index, "english", e.target.value)
                  }
                />

                <input
                  className="input"
                  placeholder="الروسية"
                  value={phrase.russian}
                  onChange={(e) =>
                    updatePhrase(index, "russian", e.target.value)
                  }
                />

                <input
                  className="input"
                  placeholder="النطق"
                  value={phrase.pronunciation}
                  onChange={(e) =>
                    updatePhrase(index, "pronunciation", e.target.value)
                  }
                />
              </div>

              <div className="item-actions">
                <button
                  className="btn btn-danger"
                  onClick={() => removePhrase(index)}
                >
                  حذف
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="section-divider" />

      <div className="file-box">
        <div className="file-box-title">صورة العبارات</div>
        {form.phrasesImage && (
  <img
    src={form.phrasesImage}
    alt="Phrases"
    style={{
      width: 220,
      borderRadius: 10,
      marginBottom: 15
    }}
  />
)}

<input
  className="file-input"
  type="file"
  onChange={(e) =>
    setImages({
      ...images,
      phrases: e.target.files[0]
    })
  }
/>
      
      </div>
    </section>

    <section className="lesson-section">
  <div className="section-top">
    <div>
      <h2 className="section-title">المحادثة</h2>
      <p className="section-desc">
        أضف محادثة قصيرة بين شخصين
      </p>
    </div>
  </div>

  <div className="bulk-box">
    <h3 className="bulk-title">إضافة محادثة متعددة</h3>

    <div className="bulk-grid"
     
    >
      <input
        className="input"
        placeholder="المتحدث"
        value={bulkConversation.speaker}
        onChange={(e) =>
          setBulkConversation({
            ...bulkConversation,
            speaker: e.target.value
          })
        }
      />

      <input
        className="input"
        placeholder="العربية"
        value={bulkConversation.arabic}
        onChange={(e) =>
          setBulkConversation({
            ...bulkConversation,
            arabic: e.target.value
          })
        }
      />

      <input
        className="input"
        placeholder="الإسبانية"
        value={bulkConversation.spanish}
        onChange={(e) =>
          setBulkConversation({
            ...bulkConversation,
            spanish: e.target.value
          })
        }
      />

      <input
        className="input"
        placeholder="الإنجليزية"
        value={bulkConversation.english}
        onChange={(e) =>
          setBulkConversation({
            ...bulkConversation,
            english: e.target.value
          })
        }
      />

      <input
        className="input"
        placeholder="الروسية"
        value={bulkConversation.russian}
        onChange={(e) =>
          setBulkConversation({
            ...bulkConversation,
            russian: e.target.value
          })
        }
      />

      <input
        className="input"
        placeholder="النطق"
        value={bulkConversation.pronunciation}
        onChange={(e) =>
          setBulkConversation({
            ...bulkConversation,
            pronunciation: e.target.value
          })
        }
      />
    </div>

    <div className="bulk-actions">
      <button
        className="btn btn-primary"
        onClick={addBulkConversation}
      >
        إضافة جميع الأسطر
      </button>

      <button
        className="btn btn-secondary"
        onClick={addConversation}
      >
        + إضافة سطر
      </button>
    </div>
  </div>

  <div className="items-list">
    {form.conversation.map((row, index) => (
      <div className="item-card" key={index}>
        <div className="item-head">
          <div className="item-title">
            سطر #{index + 1}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "120px repeat(5,1fr)",
            gap: "12px"
          }}
        >
          <input
            className="input"
            placeholder="المتحدث"
            value={row.speaker}
            onChange={(e) =>
              updateConversation(
                index,
                "speaker",
                e.target.value
              )
            }
          />

          <input
            className="input"
            placeholder="العربية"
            value={row.arabic}
            onChange={(e) =>
              updateConversation(
                index,
                "arabic",
                e.target.value
              )
            }
          />

          <input
            className="input"
            placeholder="الإسبانية"
            value={row.spanish}
            onChange={(e) =>
              updateConversation(
                index,
                "spanish",
                e.target.value
              )
            }
          />

          <input
            className="input"
            placeholder="الإنجليزية"
            value={row.english}
            onChange={(e) =>
              updateConversation(
                index,
                "english",
                e.target.value
              )
            }
          />

          <input
            className="input"
            placeholder="الروسية"
            value={row.russian}
            onChange={(e) =>
              updateConversation(
                index,
                "russian",
                e.target.value
              )
            }
          />

          <input
            className="input"
            placeholder="النطق"
            value={row.pronunciation}
            onChange={(e) =>
              updateConversation(
                index,
                "pronunciation",
                e.target.value
              )
            }
          />
        </div>

        <div className="item-actions">
          <button
            className="btn btn-danger"
            onClick={() =>
              removeConversation(index)
            }
          >
            حذف
          </button>
        </div>
      </div>
    ))}
  </div>

  <div className="section-divider" />

  <div className="file-box">
    <div className="file-box-title">
      صورة المحادثة
    </div>

    <input
      className="file-input"
      type="file"
      onChange={(e) =>
        setImages({
          ...images,
          conversation: e.target.files[0]
        })
      }
    />
  </div>
</section>

     
    <section className="lesson-section">
      <div className="section-top">
        <div>
          <h2 className="section-title">القصة</h2>
          <p className="section-desc">أدخل القصة بجميع اللغات مع النطق</p>
        </div>
      </div>

      <div className="story-grid">
        <div className="field">
          <label>القصة بالعربية</label>
          <textarea
            className="textarea"
            rows="4"
            placeholder="اكتب القصة بالعربية"
            value={form.story.ar}
            onChange={(e) =>
              setForm({
                ...form,
                story: {
                  ...form.story,
                  ar: e.target.value
                }
              })
            }
          />
        </div>

        <div className="field">
          <label>القصة بالإسبانية</label>
          <textarea
            className="textarea"
            rows="4"
            placeholder="اكتب القصة بالإسبانية"
            value={form.story.es}
            onChange={(e) =>
              setForm({
                ...form,
                story: {
                  ...form.story,
                  es: e.target.value
                }
              })
            }
          />
        </div>

        <div className="field">
          <label>القصة بالإنجليزية</label>
          <textarea
            className="textarea"
            rows="4"
            placeholder="اكتب القصة بالإنجليزية"
            value={form.story.en}
            onChange={(e) =>
              setForm({
                ...form,
                story: {
                  ...form.story,
                  en: e.target.value
                }
              })
            }
          />
        </div>

        <div className="field">
          <label>القصة بالروسية</label>
          <textarea
            className="textarea"
            rows="4"
            placeholder="اكتب القصة بالروسية"
            value={form.story.ru}
            onChange={(e) =>
              setForm({
                ...form,
                story: {
                  ...form.story,
                  ru: e.target.value
                }
              })
            }
          />
        </div>

        <div className="field">
          <label>نطق القصة</label>
          <textarea
            className="textarea"
            rows="4"
            placeholder="اكتب نطق القصة"
            value={form.story.pron}
            onChange={(e) =>
              setForm({
                ...form,
                story: {
                  ...form.story,
                  pron: e.target.value
                }
              })
            }
          />
        </div>
      </div>

      <div className="section-divider" />

      <div className="file-box">
        <div className="file-box-title">صورة القصة</div>
      {form.storyImage && (
  <img
    src={form.storyImage}
    alt="Story"
    style={{
      width: 220,
      borderRadius: 10,
      marginBottom: 15
    }}
  />
)}

<input
  className="file-input"
  type="file"
  onChange={(e) =>
    setImages({
      ...images,
      story: e.target.files[0]
    })
  }
/>
      </div>
    </section>

    <div className="page-actions">
      <button

className="btn btn-success btn-save"

onClick={() => onSave(form, images)}

>

{buttonText}

</button>
    </div>
    <style>
      {
        `
        /* =========================
   PAGE
========================= */
.lesson-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
  direction: rtl;
  color: #0f172a;
}

.lesson-page * {
  box-sizing: border-box;
}

.lesson-header {
  margin-bottom: 24px;
}

.lesson-title {
  margin: 0;
  font-size: 32px;
  font-weight: 800;
  color: #0f172a;
}

.lesson-subtitle {
  margin-top: 8px;
  color: #64748b;
  font-size: 15px;
}

/* =========================
   SECTIONS / CARDS
========================= */
.lesson-section {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 22px;
  margin-bottom: 22px;
  box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
}

.section-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.section-title {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
}

.section-desc {
  margin: 6px 0 0;
  color: #64748b;
  font-size: 14px;
}

.section-divider {
  border: 0;
  border-top: 1px solid #e2e8f0;
  margin: 18px 0;
}

/* =========================
   FORM LAYOUT
========================= */
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.form-grid-1 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field label {
  font-size: 14px;
  font-weight: 700;
  color: #334155;
}

.field-hint {
  font-size: 12px;
  color: #94a3b8;
  margin-top: -2px;
}

/* =========================
   INPUTS / TEXTAREA / FILE
========================= */
.input,
.textarea,
.file-input {
  width: 100%;
  border: 1px solid #dbeafe;
  background: #f8fafc;
  border-radius: 14px;
  padding: 14px 16px;
  font-size: 15px;
  outline: none;
  transition: 0.2s ease;
  color: #0f172a;
}

.input::placeholder,
.textarea::placeholder {
  color: #94a3b8;
}

.input:focus,
.textarea:focus,
.file-input:focus {
  border-color: #6366f1;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.12);
}

.textarea {
  min-height: 120px;
  resize: vertical;
  line-height: 1.7;
}

.file-box {
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 16px;
  padding: 16px;
}

.file-box-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #334155;
}

/* =========================
   BULK BOX
========================= */
.bulk-box {
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 18px;
  margin-bottom: 18px;
}

.bulk-title {
  margin: 0 0 14px;
  font-size: 18px;
  font-weight: 800;
  color: #0f172a;
}

.bulk-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.bulk-actions {
  margin-top: 14px;
  display: flex;
  justify-content: flex-start;
  gap: 10px;
  flex-wrap: wrap;
}

/* =========================
   WORD / PHRASE ROWS
========================= */
.items-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
}

.item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.item-title {
  font-size: 16px;
  font-weight: 800;
  color: #0f172a;
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.item-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 14px;
}

/* =========================
   STORY GRID
========================= */
.story-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

/* =========================
   BUTTONS
========================= */
.btn {
  border: none;
  outline: none;
  cursor: pointer;
  border-radius: 14px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 800;
  transition: 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: #4f46e5;
  color: white;
  box-shadow: 0 10px 24px rgba(79, 70, 229, 0.22);
}

.btn-primary:hover {
  background: #4338ca;
}

.btn-secondary {
  background: #e0e7ff;
  color: #3730a3;
}

.btn-secondary:hover {
  background: #c7d2fe;
}

.btn-success {
  background: #16a34a;
  color: white;
  box-shadow: 0 10px 24px rgba(22, 163, 74, 0.18);
}

.btn-success:hover {
  background: #15803d;
}

.btn-danger {
  background: #fee2e2;
  color: #b91c1c;
}

.btn-danger:hover {
  background: #fecaca;
}

.btn-save {
  min-width: 220px;
  height: 52px;
  font-size: 16px;
}

/* =========================
   FOOTER ACTION
========================= */
.page-actions {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

/* =========================
   EMPTY NOTE
========================= */
.empty-note {
  padding: 16px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #64748b;
  text-align: center;
  font-size: 14px;
}

/* =========================
   RESPONSIVE
========================= */
@media (max-width: 1200px) {
  .bulk-grid,
  .item-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .lesson-page {
    padding: 16px;
  }

  .lesson-title {
    font-size: 26px;
  }

  .lesson-section {
    padding: 16px;
    border-radius: 16px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .bulk-grid,
  .item-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 20px;
  }

  .btn {
    width: 100%;
  }

  .item-actions,
  .bulk-actions,
  .page-actions {
    flex-direction: column;
  }

  .btn-save {
    width: 100%;
  }
}
          `
      }
    </style>
  </div>
);  




 
}

