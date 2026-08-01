export default function StorySection({
  story,
  storyImage,
  language
}) {

  const sections = [
    {
      key: "ar",
      title: "العربية"
    },
    {
      key: "es",
      title: "الإسبانية"
    },
    {
      key: "en",
      title: "الإنجليزية"
    },
    {
      key: "ru",
      title: "الروسية"
    }
  ];

  const mapLanguage = {
    arabic: "ar",
    spanish: "es",
    english: "en",
    russian: "ru"
  };

  const visibleSections =
    language === "all"
      ? sections
      : sections.filter(
          s => s.key === mapLanguage[language]
        );

  return (
    <div className="story">

      <img src={storyImage} alt="" />

      <h2>📖 القصة</h2>

      {visibleSections.map(section => (

        <div
          key={section.key}
          className="story-card"
        >

          <h3>{section.title}</h3>

          <p>{story[section.key]}</p>

          {section.key === "ru" && (
            <>
              <hr />

              <h3>🗣 النطق</h3>

              <p>{story.pron}</p>
            </>
          )}

        </div>

      ))}

    </div>
  );
}


/*
export default function StorySection({story, storyImage}){

return(

<div className="story">
<img src={storyImage}/>
<h2>

📖 القصة

</h2>

<div className="story-card">

<h3>العربية</h3>

<p>{story.ar}</p>

</div>

<div className="story-card">

<h3>الإسبانية</h3>

<p>{story.es}</p>

</div>

<div className="story-card">

<h3>الإنجليزية</h3>

<p>{story.en}</p>

</div>

<div className="story-card">

<h3>الروسية</h3>

<p>{story.ru}</p>

</div>

<div className="story-card">

<h3>النطق</h3>

<p>{story.pron}</p>

</div>

</div>

);

}*/