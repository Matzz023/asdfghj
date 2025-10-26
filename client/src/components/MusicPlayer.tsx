import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import musicFile from "@assets/MONTAGEM AMOSTRA_1761502548782.mp3";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    const attemptAutoplay = async () => {
      if (audioRef.current) {
        try {
          audioRef.current.currentTime = 0;
          audioRef.current.volume = volume;
          audioRef.current.muted = false;
          const playPromise = audioRef.current.play();
          if (playPromise !== undefined) {
            await playPromise;
            setIsPlaying(true);
            setIsMuted(false);
          }
        } catch (error) {
          console.log("Autoplay prevented. Trying with user interaction...");
          const handleFirstInteraction = async () => {
            if (audioRef.current) {
              try {
                audioRef.current.muted = false;
                await audioRef.current.play();
                setIsPlaying(true);
                setIsMuted(false);
                document.removeEventListener('click', handleFirstInteraction);
                document.removeEventListener('keydown', handleFirstInteraction);
              } catch (e) {
                console.log("Playback failed");
              }
            }
          };
          document.addEventListener('click', handleFirstInteraction, { once: true });
          document.addEventListener('keydown', handleFirstInteraction, { once: true });
        }
      }
    };

    attemptAutoplay();
  }, []);

  const togglePlay = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Audio playback failed:", error);
          setIsPlaying(false);
        }
      }
    }
  };

  const toggleMute = async () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if (audioRef.current) {
      audioRef.current.muted = newMutedState;
      if (!isPlaying && !newMutedState) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Audio playback failed:", error);
        }
      }
    }
  };

  const handleVolumeChange = (values: number[]) => {
    setVolume(values[0]);
    if (values[0] > 0) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="relative">
        <div
          className="border border-white/10 rounded-full px-3 py-2 shadow-2xl"
          style={{
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            backgroundColor: "rgba(15, 15, 20, 0.6)",
          }}
        >
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={togglePlay}
              className="rounded-full w-7 h-7 hover-elevate"
              data-testid="button-play-pause"
              aria-label={isPlaying ? "Pause music" : "Play music"}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" />
              )}
            </Button>

            <div
              className="relative"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <Button
                size="icon"
                variant="ghost"
                onClick={toggleMute}
                className="rounded-full w-7 h-7 hover-elevate"
                data-testid="button-mute"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </Button>

              {showVolumeSlider && (
                <div
                  className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 border border-white/10 rounded-full px-2 py-4 transition-opacity"
                  style={{
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    backgroundColor: "rgba(15, 15, 20, 0.8)",
                  }}
                  onMouseEnter={() => setShowVolumeSlider(true)}
                  onMouseLeave={() => setShowVolumeSlider(false)}
                >
                  <Slider
                    value={[volume]}
                    min={0}
                    max={1}
                    step={0.01}
                    onValueChange={handleVolumeChange}
                    orientation="vertical"
                    className="h-24"
                    data-testid="slider-volume"
                    aria-label="Volume control"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        loop
        src={musicFile}
        preload="auto"
      />
    </div>
  );
}
