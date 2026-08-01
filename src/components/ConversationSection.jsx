export default function ConversationSection({
  conversation,
  conversationImage,
  language
}) {

  const translations = [
    {
      key: "arabic",
      title: "🇸🇦 العربية"
    },
    {
      key: "spanish",
      title: "🇪🇸 الإسبانية"
    },
    {
      key: "english",
      title: "🇬🇧 الإنجليزية"
    },
    {
      key: "russian",
      title: "🇷🇺 الروسية"
    } 
  ];
  const visibleTranslations =
  language === "all"
    ? [
        ...translations,
        {
          key: "pronunciation",
          title: "🗣 النطق"
        }
      ]
    : language === "russian"
    ? [
        {
          key: "russian",
          title: "🇷🇺 الروسية"
        },
        {
          key: "pronunciation",
          title: "🗣 النطق"
        }
      ]
    : translations.filter(
        t => t.key === language
      );
/*
  const visibleTranslations =
    language === "all"
      ? translations
      : translations.filter(
          t => t.key === language
        );*/

  return (
    <div className="conversation-section">

      {conversationImage && (
        <img
          src={conversationImage}
          alt="Conversation"
          className="conversation-image"
        />
      )}

      <h2 className="conversation-title">
        💬 المحادثة
      </h2>

      <div className="conversation-chat">

        {conversation.map((item, index) => (

          <div
            key={index}
            className={`message ${
              item.speaker === "A"
                ? "message-left"
                : "message-right"
            }`}
          >

            <div className="avatar">
              {item.speaker}
            </div>

            <div className="message-body">

              <div className="translations-grid">

                {visibleTranslations.map(lang => (
                    <div
  key={lang.key}
  className={`translation-box ${
    lang.key === "pronunciation"
      ? "pronunciation-box"
      : ""
  }`}
>
               {/*
                <div
                    key={lang.key}
                    className={`translation-box ${
                      lang.key === "pronunciation" &&
                      language === "all"
                        ? "pronunciation-box"
                        : ""
                    }`}
                  >
                */}
                 

                    <span>{lang.title}</span>

                    <p>{item[lang.key]}</p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        ))}

      </div>

      <style>
        {`
.conversation-chat{
    display:flex;
    flex-direction:column;
    gap:20px;
    margin-top:30px;
}

.message{
    display:flex;
    align-items:flex-start;
    gap:15px;
}

.message-left{
    justify-content:flex-start;
}

.message-right{
    justify-content:flex-end;
    flex-direction:row-reverse;
}

.avatar{
    width:55px;
    height:55px;
    border-radius:50%;
    background:#2563eb;
    color:#fff;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:20px;
    font-weight:bold;
    flex-shrink:0;
}

.message-right .avatar{
    background:#16a34a;
}

.message-body{
    flex:1;
    background:#1e293b;
    border-radius:18px;
    padding:18px;
    box-shadow:0 10px 25px rgba(0,0,0,.25);
}

.translations-grid{
    display:grid;
    grid-template-columns:repeat(2,minmax(220px,1fr));
    gap:14px;
    width:100%;
}

.translation-box{
    background:#0f172a;
    border:1px solid rgba(255,255,255,.08);
    border-radius:12px;
    padding:12px 15px;
}

.translation-box span{
    display:block;
    color:#94a3b8;
    font-size:13px;
    font-weight:600;
    margin-bottom:8px;
}

.translation-box p{
    margin:0;
    color:#fff;
    line-height:1.7;
    font-size:15px;
    word-break:break-word;
}

.pronunciation-box{
    grid-column:1 / -1;
    background:#172554;
}

@media (max-width:900px){

    .message{
        flex-direction:column;
    }

    .message-right{
        flex-direction:column;
        align-items:flex-end;
    }

    .translations-grid{
        grid-template-columns:1fr;
    }

    .pronunciation-box{
        grid-column:auto;
    }

}
`}
      </style>

    </div>
  );

}
/*
export default function ConversationSection({
  conversation,
  conversationImage
}) {

    return (
  <div className="conversation-section">

    {conversationImage && (
      <img
        src={conversationImage}
        alt="Conversation"
        className="conversation-image"
      />
    )}

    <h2 className="conversation-title">
      💬 المحادثة
    </h2>

    <div className="conversation-chat">

      {conversation.map((item, index) => (

        <div
          key={index}
          className={`message ${
            item.speaker === "A"
              ? "message-left"
              : "message-right"
          }`}
        >

          <div className="avatar">
            {item.speaker}
          </div>

        
          <div className="message-body">
            <div className="translations-grid">

  <div className="translation-box">
    <span>🇸🇦 العربية</span>
    <p>{item.arabic}</p>
  </div>

  <div className="translation-box">
    <span>🇪🇸 الإسبانية</span>
    <p>{item.spanish}</p>
  </div>

  <div className="translation-box">
    <span>🇬🇧 الإنجليزية</span>
    <p>{item.english}</p>
  </div>

  <div className="translation-box">
    <span>🇷🇺 الروسية</span>
    <p>{item.russian}</p>
  </div>

  <div className="translation-box pronunciation-box">
    <span>🗣 النطق</span>
    <p>{item.pronunciation}</p>
  </div>

</div>
          </div>
          

        </div>

      ))}

    </div>
    <style>
        {`
        .conversation-chat{
    display:flex;
    flex-direction:column;
    gap:20px;
    margin-top:30px;
}

.message{
    display:flex;
    align-items:flex-start;
    gap:15px;
}

.message-left{
    justify-content:flex-start;
}

.message-right{
    justify-content:flex-end;
    flex-direction:row-reverse;
}

.avatar{
    width:55px;
    height:55px;
    border-radius:50%;
    background:#2563eb;
    color:#fff;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:20px;
    font-weight:bold;
    flex-shrink:0;
}

.message-right .avatar{
    background:#16a34a;
}
    .message-body{
    flex:1;
    background:#1e293b;
    border-radius:18px;
    padding:18px;
    box-shadow:0 10px 25px rgba(0,0,0,.25);
}

.translations-grid{
    display:grid;
    grid-template-columns:repeat(2,minmax(220px,1fr));
    gap:14px;
    margin-top:15px;
    width:100%;
}

.translation-box{
    background:#0f172a;
    border:1px solid rgba(255,255,255,.08);
    border-radius:12px;
    padding:12px 15px;
}

.translation-box span{
    display:block;
    color:#94a3b8;
    font-size:13px;
    font-weight:600;
    margin-bottom:8px;
}

.translation-box p{
    margin:0;
    color:#fff;
    line-height:1.7;
    font-size:15px;
    word-break:break-word;
}

.pronunciation-box{
    grid-column:1 / -1;
    background:#172554;
}

@media (max-width:900px){

    .message{
        flex-direction:column;
    }

    .message-right{
        flex-direction:column;
        align-items:flex-end;
    }

    .translations-grid{
        grid-template-columns:1fr;
    }

    .pronunciation-box{
        grid-column:auto;
    }
}`}
    </style>
   


  </div>
);
 
}
*/