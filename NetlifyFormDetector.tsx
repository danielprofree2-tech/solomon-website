/**
 * This hidden form helps Netlify detect the form fields at build time.
 * It is not visible to users.
 */
export default function NetlifyFormDetector() {
  return (
    <form
      name="contact"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      hidden
      aria-hidden="true"
    >
      <input type="text" name="fullName" />
      <input type="email" name="email" />
      <input type="text" name="bookTitle" />
      <input type="text" name="bookGenre" />
      <input type="text" name="serviceRequired" />
      <textarea name="details"></textarea>
      <input name="bot-field" />
    </form>
  );
}
