// recorder.js

let mediaRecorder;
let recordedChunks = [];
let isRecording = false;

async function toggleRecording() {
    const recordBtn = document.getElementById("recordBtn");

    if (!isRecording) {
        // Ask for permission to record screen
        try {
            const stream = await navigator.mediaDevices.getDisplayMedia({
                video: { mediaSource: "screen" },
                audio: true
            });

            mediaRecorder = new MediaRecorder(stream);
            recordedChunks = [];

            mediaRecorder.ondataavailable = event => {
                if (event.data.size > 0) {
                    recordedChunks.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(recordedChunks, { type: "video/webm" });
                const url = URL.createObjectURL(blob);

                // Automatically download recording
                const a = document.createElement("a");
                a.href = url;
                a.download = `recording_${Date.now()}.webm`;
                a.click();

                URL.revokeObjectURL(url);
            };

            mediaRecorder.start();
            isRecording = true;
            recordBtn.textContent = "Stop Recording";
            recordBtn.style.background = "#e74c3c";

        } catch (err) {
            console.error("Error starting recording:", err);
            alert("Failed to start screen recording.");
        }
    } else {
        // Stop recording
        mediaRecorder.stop();
        isRecording = false;
        recordBtn.textContent = "Start Recording";
        recordBtn.style.background = "#3498db";
    }
}
