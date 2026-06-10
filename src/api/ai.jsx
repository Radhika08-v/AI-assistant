import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = '';//add api key
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Text Generation
export const fetchAIResponse = async (messages) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });

    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({ history });
    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastMessage);

    return result.response.text();
  } catch (error) {
    console.error('Gemini text error:', error);
    return 'Sorry, Error. Try again!';
  }
};

// Free Image Generation
export const generateImage = async (prompt) => {
  try {
    const encodedPrompt = encodeURIComponent(prompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true&model=flux`;
    return imageUrl;
  } catch (error) {
    console.error('Image generation error:', error);
    return null;
  }
};