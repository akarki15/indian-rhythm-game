/**
 * Synthesized Bollywood Music Generator
 * High-quality recognizable melodies with Dholak beats
 */

class SynthMusicGenerator {
    constructor(audioContext) {
        this.ctx = audioContext;
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);

        this.setupEffects();

        this.isPlaying = false;
        this.startTime = 0;
        this.oscillators = [];
    }

    setupEffects() {
        // Reverb-like delay effect
        this.delay = this.ctx.createDelay();
        this.delay.delayTime.value = 0.25;
        this.delayFeedback = this.ctx.createGain();
        this.delayFeedback.gain.value = 0.3;

        this.masterGain.connect(this.delay);
        this.delay.connect(this.delayFeedback);
        this.delayFeedback.connect(this.delay);
        this.delayFeedback.connect(this.ctx.destination);
    }

    static NOTES = {
        'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'F#3': 185.00, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94,
        'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'F#4': 369.99, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88,
        'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'A5': 880.00, 'B5': 987.77
    };

    static KKHH_MELODY = [
        // Chorus: "Tum paas aaye"
        { note: 'B3', time: 0.0, dur: 0.4 }, { note: 'B3', time: 0.5, dur: 0.4 },
        { note: 'C4', time: 1.0, dur: 0.4 }, { note: 'D4', time: 1.5, dur: 0.4 },
        { note: 'E4', time: 2.0, dur: 0.4 }, { note: 'D4', time: 2.5, dur: 0.4 },
        { note: 'C4', time: 3.0, dur: 0.8 },

        // "Yoon muskuraye"
        { note: 'B3', time: 4.0, dur: 0.4 }, { note: 'B3', time: 4.5, dur: 0.4 },
        { note: 'C4', time: 5.0, dur: 0.4 }, { note: 'D4', time: 5.5, dur: 0.4 },
        { note: 'E4', time: 6.0, dur: 0.4 }, { note: 'D4', time: 6.5, dur: 0.4 },
        { note: 'B3', time: 7.0, dur: 0.8 },

        // "Tumne na jaane kya"
        { note: 'G4', time: 8.0, dur: 0.4 }, { note: 'F#4', time: 8.5, dur: 0.4 },
        { note: 'E4', time: 9.0, dur: 0.4 }, { note: 'D4', time: 9.5, dur: 0.4 },
        { note: 'C4', time: 10.0, dur: 0.4 }, { note: 'B3', time: 10.5, dur: 0.8 },

        // "Sapne dikhaye"
        { note: 'A3', time: 12.0, dur: 0.4 }, { note: 'B3', time: 12.5, dur: 0.4 },
        { note: 'C4', time: 13.0, dur: 0.4 }, { note: 'B3', time: 13.5, dur: 0.4 },
        { note: 'A3', time: 14.0, dur: 0.4 }, { note: 'G3', time: 14.5, dur: 1.2 },

        // "Ab toh mera dil"
        { note: 'G4', time: 16.0, dur: 0.2 }, { note: 'G4', time: 16.3, dur: 0.2 },
        { note: 'G4', time: 16.6, dur: 0.2 }, { note: 'A4', time: 17.0, dur: 0.4 },
        { note: 'G4', time: 17.5, dur: 0.2 }, { note: 'F4', time: 17.8, dur: 0.2 },
        { note: 'E4', time: 18.2, dur: 0.2 }, { note: 'D4', time: 18.6, dur: 0.4 },

        // "Jaage na sota hai"
        { note: 'D4', time: 19.5, dur: 0.2 }, { note: 'D4', time: 19.8, dur: 0.2 },
        { note: 'D4', time: 20.1, dur: 0.2 }, { note: 'F4', time: 20.5, dur: 0.4 },
        { note: 'E4', time: 21.0, dur: 0.2 }, { note: 'D4', time: 21.3, dur: 0.2 },
        { note: 'C4', time: 21.7, dur: 0.2 }, { note: 'B3', time: 22.1, dur: 0.4 },

        // "Kya karoon haaye"
        { note: 'G4', time: 23.0, dur: 0.2 }, { note: 'G4', time: 23.3, dur: 0.2 },
        { note: 'G4', time: 23.6, dur: 0.2 }, { note: 'G4', time: 24.0, dur: 0.2 },
        { note: 'G4', time: 24.3, dur: 0.2 }, { note: 'G4', time: 24.6, dur: 0.8 },

        // "Kuch kuch hota hai"
        { note: 'A4', time: 26.0, dur: 0.3 }, { note: 'G4', time: 26.5, dur: 0.3 },
        { note: 'F4', time: 27.0, dur: 0.3 }, { note: 'E4', time: 27.5, dur: 0.3 },
        { note: 'D4', time: 28.0, dur: 0.3 }, { note: 'C4', time: 28.5, dur: 1.5 }
    ];

    static JIMMY_MELODY = [
        // "Jimmy Jimmy"
        { note: 'G4', time: 0.0, dur: 0.2 }, { note: 'G4', time: 0.3, dur: 0.2 },
        { note: 'G4', time: 0.6, dur: 0.2 }, { note: 'G4', time: 0.9, dur: 0.2 },
        // "Aaja Aaja"
        { note: 'C5', time: 1.2, dur: 0.3 }, { note: 'C5', time: 1.6, dur: 0.3 },
        { note: 'B4', time: 2.0, dur: 0.3 }, { note: 'A4', time: 2.4, dur: 0.3 },

        // Hook Repeat
        { note: 'G4', time: 4.0, dur: 0.2 }, { note: 'G4', time: 4.3, dur: 0.2 },
        { note: 'G4', time: 4.6, dur: 0.2 }, { note: 'G4', time: 4.9, dur: 0.2 },
        { note: 'C5', time: 5.2, dur: 0.3 }, { note: 'C5', time: 5.6, dur: 0.3 },
        { note: 'B4', time: 6.0, dur: 0.3 }, { note: 'A4', time: 6.4, dur: 0.3 },

        // "Tere liye maine janam liya" - simplified
        { note: 'G4', time: 8.0, dur: 0.4 }, { note: 'G4', time: 8.5, dur: 0.4 },
        { note: 'G4', time: 9.0, dur: 0.4 }, { note: 'G4', time: 9.5, dur: 0.4 },
        { note: 'F4', time: 10.0, dur: 0.4 }, { note: 'F4', time: 10.5, dur: 0.4 },
        { note: 'G4', time: 11.0, dur: 0.8 }
    ];

    playNote(freq, startTime, duration, type = 'melody') {
        if (!freq || isNaN(freq)) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        this.oscillators.push(osc);

        if (type === 'melody') {
            osc.type = 'sawtooth';
            filter.type = 'lowpass';
            filter.frequency.value = 1500;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

            // Subtle vibrato
            const lfo = this.ctx.createOscillator();
            const lfoGain = this.ctx.createGain();
            lfo.frequency.value = 6;
            lfoGain.gain.value = 5;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);
            lfo.start(startTime);
            lfo.stop(startTime + duration);
            this.oscillators.push(lfo);
        } else if (type === 'bass') {
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.3, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        }

        osc.frequency.setValueAtTime(freq, startTime);
        osc.start(startTime);
        osc.stop(startTime + duration);
    }

    playDhol(startTime, type = 'bass') {
        if (type === 'bass') { // Don
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.masterGain);

            this.oscillators.push(osc);

            osc.frequency.setValueAtTime(120, startTime);
            osc.frequency.exponentialRampToValueAtTime(40, startTime + 0.15);

            gain.gain.setValueAtTime(0.6, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);

            osc.start(startTime);
            osc.stop(startTime + 0.4);
        } else { // Ka
            const noise = this.ctx.createBufferSource();
            const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.1, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < buffer.length; i++) data[i] = Math.random() * 2 - 1;
            noise.buffer = buffer;

            const gain = this.ctx.createGain();
            const filter = this.ctx.createBiquadFilter();
            noise.connect(filter);
            filter.connect(gain);
            gain.connect(this.masterGain);

            filter.type = 'highpass';
            filter.frequency.value = 1500;
            gain.gain.setValueAtTime(0.25, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);

            noise.start(startTime);
            // Noise sources don't need Stop() if they are buffer sources with short buffers
        }
    }

    playSong(songId, totalDuration = 120) {
        this.stop();
        this.isPlaying = true;
        this.startTime = this.ctx.currentTime;

        const isKKHH = songId === 'kkhh';
        const melody = isKKHH ? SynthMusicGenerator.KKHH_MELODY : SynthMusicGenerator.JIMMY_MELODY;
        const bpm = isKKHH ? 104 : 132;
        const beatInterval = 60 / bpm;
        const loopDuration = isKKHH ? 30 : 12;

        // Schedule melody loops
        let currentTime = 0;
        while (currentTime < totalDuration) {
            melody.forEach(n => {
                const freq = SynthMusicGenerator.NOTES[n.note];
                if (freq) {
                    const scheduleTime = this.startTime + currentTime + (n.time * (isKKHH ? 1 : 0.8));
                    this.playNote(freq, scheduleTime, n.dur, 'melody');
                }
            });
            currentTime += loopDuration;
        }

        // Bass and Dhol loops
        currentTime = 0;
        while (currentTime < totalDuration) {
            this.playDhol(this.startTime + currentTime, 'bass');
            const c3Freq = SynthMusicGenerator.NOTES['C3'];
            if (c3Freq) {
                this.playNote(c3Freq, this.startTime + currentTime, beatInterval, 'bass');
            }

            this.playDhol(this.startTime + currentTime + beatInterval, 'ka');

            this.playDhol(this.startTime + currentTime + beatInterval * 2, 'bass');
            const g3Freq = SynthMusicGenerator.NOTES['G3'];
            if (g3Freq) {
                this.playNote(g3Freq, this.startTime + currentTime + beatInterval * 2, beatInterval, 'bass');
            }

            this.playDhol(this.startTime + currentTime + beatInterval * 3, 'ka');

            currentTime += beatInterval * 4;
        }
    }

    stop() {
        this.isPlaying = false;

        // Stop all oscillators
        this.oscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) { }
        });
        this.oscillators = [];

        // Ramp down master gain
        if (this.masterGain) {
            this.masterGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
        }

        // Clean disconnect after ramp
        setTimeout(() => {
            if (this.masterGain) this.masterGain.disconnect();
            this.masterGain = this.ctx.createGain();
            this.masterGain.connect(this.ctx.destination);
            this.setupEffects();
        }, 150);
    }

    getCurrentTime() {
        if (!this.isPlaying) return 0;
        return this.ctx.currentTime - this.startTime;
    }

    setVolume(v) {
        if (this.masterGain) this.masterGain.gain.value = v;
    }
}
