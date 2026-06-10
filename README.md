# flamesweb
A premium, responsive FLAMES calculator featuring a modern UI, dynamic CSS animations, and inter active state highlights. <br>
FLAMES Destiny is a modern, interactive web application that reimagines the nostalgic childhood relationship game with a high-end, premium user experience. Built with a focus on polished UI/UX design, the application features an elegant glassmorphism aesthetic tailored to create an immersive, responsive interface.<br>
link :https://mohammedmaazx.github.io/flamesweb/ <br>

## 🛠️ How the Code Works

The logic behind this web application is split cleanly into three main parts:

### 1. Character Filtering (The Setup)
When you click "Calculate", the JavaScript code captures both names from the input fields. It strips away any empty blank spaces and converts everything to lowercase. It then loops through the characters, crossing out and eliminating common matching letters found in both names. 

### 2. The FLAMES Elimination Loop
Once the duplicate letters are removed, the code counts up the remaining total number of letters left over (let's call this number `X`). 
* The system starts with the full word **"FLAMES"** (6 letters).
* It counts forward by `X` steps. Whichever letter it lands on gets sliced out of the string.
* It repeats this looping elimination countdown using a modulus structural formula over the remaining letters until only **one final letter** remains.

### 3. Dynamic Video Rendering (The Output)
Instead of just displaying flat text, the final letter (`F`, `L`, `A`, `M`, `E`, or `S`) updates an internal event state. If the result is **'M' (Marriage)** or **'F' (Friends)**, a JavaScript trigger injects the matching `.mp4` video file directly into a hidden video container element, unhides it, and automatically initiates the media playback.
