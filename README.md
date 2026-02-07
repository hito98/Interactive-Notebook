An AI sketchbook that reads your questions and your drawings.

🌟 What it does
Deciphers Drawings: Scribble a diagram, a cat, or a flowchart. The AI sees it and explains it.

Hybrid Input: Type your question or draw it. It handles both at the same time.

Personality: Custom system prompts make the AI sound like a real person, not a textbook.

Speedy: Built on the Gemini 3 Flash model, so there's almost zero lag between "Draw" and "Guess."

🛠️ The "Under the Hood" Stuff
Frontend: Just some vanilla JS and the HTML5 Canvas API.

Backend: Node.js + Express.

The Brain: Google’s gemini-3-flash-preview using multimodal vision.

Logic: Converts your canvas pixels into a Base64 string and sends it to the cloud.

🚀 Get it Running
Want to mess around with it? Here’s the 2-minute setup:

Clone it: git clone https://github.com/your-username/Interactive-Notebook.git

Install: npm install

Key it up: Create a .env file and drop your Gemini API key in there:

Code snippet
GEMINI_API_KEY=your_key_here
Launch: node server.js

Go to http://localhost:3000 and start sketching and typing.
