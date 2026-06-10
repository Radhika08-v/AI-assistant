import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: '', 
  dangerouslyAllowBrowser: true,
});


export const fetchAIResponse = async (messages) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: messages,
      max_tokens: 1000,
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.log('OpenAI Error:', error);
    return 'Error, try again.';
  }
};

export const generateImage = async (prompt) => {
  try {
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: '1024x1024',
    });
    return response.data[0].url;
  } catch (error) {
    console.log('Image Error:', error);
    return null;
  }
};