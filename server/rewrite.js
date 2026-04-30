
const fetch = require('node-fetch');

// Simple function to call Gemini API using fetch
async function rewriteMessage(message, tone) {
  const apiKey = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
  // const prompt = `Rewrite in ${tone} tone: ${message}`;
  const prompt = `
Rewrite the following message into a proper email in a ${tone} tone.

Follow these rules strictly:
- Start with a greeting (e.g., Dear Sir/Ma'am or Hello [Name])
- Convert the content into clear, structured paragraphs
- Maintain the ${tone} tone throughout
- Add a polite closing line
- End with a professional sign-off (e.g., Regards, Thank you)

Message:
"${message}"
`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }]
  };
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    console.log('Gemini API full response:', JSON.stringify(data, null, 2));
    // Adjust this as per the actual Gemini API response structure
    if (data && data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    } else if (data && data.text) {
      return data.text;
    } else {
      throw new Error('No valid response from Gemini API');
    }
  } catch (err) {
    console.error('Gemini API error:', err.message || err);
    throw err;
  }
}

module.exports = { rewriteMessage };