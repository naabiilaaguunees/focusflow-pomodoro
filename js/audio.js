let audioContext = null;


export async function initializeAudio() {

    try {

        if (!audioContext) {
            audioContext = new AudioContext();
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

    } catch (error) {

        console.warn("Audio initialization failed:", error);

    }
}


export function playCompletionSound() {

    if (!audioContext ||
        audioContext.state !== "running") {
        return;
    }

    const frequencies = [523.25, 659.25, 783.99];

    frequencies.forEach((frequency, index) => {

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        const startTime =
            audioContext.currentTime + index * 0.2;

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0, startTime);

        gain.gain.linearRampToValueAtTime(
            0.15,
            startTime + 0.02
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            startTime + 0.3
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start(startTime);

        oscillator.stop(startTime + 0.3);

    });
}
