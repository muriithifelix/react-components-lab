function Article({
  title,
  date = "January 1, 1970",
  preview,
  minutes
}) {
  let readingTime;

  if (minutes < 30) {
    readingTime = "☕️".repeat(Math.ceil(minutes / 5));
  } else {
    readingTime = "🍱".repeat(Math.ceil(minutes / 10));
  }

  return (
    <article>
      <h3>{title}</h3>
      <small>
        {date} | {readingTime} {minutes} min read
      </small>
      <p>{preview}</p>
    </article>
  );
}

export default Article;