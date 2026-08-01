export default function WordsTable({
  words,
  wordsImage,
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
      : columns.filter(c => c.key === language);

  return (
    <>
      <img src={wordsImage} alt="" />

      <h2>📚 الكلمات</h2>

      <table>

        <thead>
          <tr>

            {visibleColumns.map(col => (
              <>
                <th key={col.key}>
                  {col.title}
                </th>

                {col.key === "russian" && (
                  <th>🗣 النطق</th>
                )}
              </>
            ))}

          </tr>
        </thead>

        <tbody>

          {words.map((word, index) => (

            <tr key={index}>

              {visibleColumns.map(col => (
                <>
                  <td key={col.key}>
                    {word[col.key]}
                  </td>

                  {col.key === "russian" && (
                    <td>{word.pronunciation}</td>
                  )}
                </>
              ))}

            </tr>

          ))}

        </tbody>

      </table>

    </>
  );

}



/*
export default function WordsTable({words, wordsImage}){
 
return(

<>
<img src={wordsImage}/>

<h2>

📚 الكلمات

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
words.map((word,index)=>(

<tr key={index}>

<td>{word.arabic}</td>

<td>{word.spanish}</td>

<td>{word.english}</td>

<td>{word.russian}</td>

<td>{word.pronunciation}</td>

</tr>

))
}

</tbody>


</table>




</>

);

}
*/













