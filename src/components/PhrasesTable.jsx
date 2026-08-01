import React from "react";

export default function PhrasesTable({
  phrases,
  phrasesImage,
  language
}) {

  const columns = [
    {
      key: "arabic",
      title: "العربية"
    },
    {
      key: "spanish",
      title: "الإسبانية"
    },
    {
      key: "english",
      title: "الإنجليزية"
    },
    {
      key: "russian",
      title: "الروسية"
    }
  ];

  const visibleColumns =
    language === "all"
      ? columns
      : columns.filter(col => col.key === language);

  return (
    <>
      <img src={phrasesImage} alt="" />

      <h2>💬 العبارات</h2>

      <table>

        <thead>
          <tr>

            {visibleColumns.map(col => (
              <React.Fragment key={col.key}>

                <th>{col.title}</th>

                {col.key === "russian" && (
                  <th>🗣 النطق</th>
                )}

              </React.Fragment>
            ))}

          </tr>
        </thead>

        <tbody>

          {phrases.map((phrase, index) => (

            <tr key={index}>

              {visibleColumns.map(col => (
                <React.Fragment key={col.key}>

                  <td>{phrase[col.key]}</td>

                  {col.key === "russian" && (
                    <td>{phrase.pronunciation}</td>
                  )}

                </React.Fragment>
              ))}

            </tr>

          ))}

        </tbody>

      </table>

    </>
  );

}


/*
export default function PhrasesTable({phrases, phrasesImage}){

return(

<>
<img src={phrasesImage}/>
<h2>

💬 العبارات

</h2>

<table>

<thead>

<tr>

<th>العربية</th>

<th>الإسبانية</th>

<th>الإنجليزية</th>

<th>الروسية</th>

<th>النطق</th>

</tr>

</thead>

<tbody>

{
phrases.map((phrase,index)=>(

<tr key={index}>

<td>{phrase.arabic}</td>

<td>{phrase.spanish}</td>

<td>{phrase.english}</td>

<td>{phrase.russian}</td>

<td>{phrase.pronunciation}</td>

</tr>

))
}

</tbody>

</table>

</>

);

}
*/