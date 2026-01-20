import type { tPlayerState } from "../../../types/music.types";
import { useState, useRef, useEffect } from "react";
import './player.scss';
import { sampleTrack } from "../../../types/musicData";

export default function Player() {

    const [playerState, setPlayerState] = useState<tPlayerState>({
    isPlaying: false,
    currentTrack: null,
    duration: sampleTrack[0].duration,
    volume: 100,
    repeat: false,
    isFavorite: sampleTrack[0].isAFavorite,
    nameTrack: sampleTrack[0].title,
    nameArtist: sampleTrack[0].name,
    lyricks: sampleTrack[0].lyricks,
    imageUrl: sampleTrack[0].imageUrl,
    src: sampleTrack[0].src
    });

    const [currentTrack, setCurrentTrack] = useState<number>(0);

    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (playerState.isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch((error) => {
                    console.error("Error playing audio:", error);
                });
            }
            setPlayerState({ ...playerState, isPlaying: !playerState.isPlaying });
        }
    }
    
    const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = Number(event.target.value);
        setPlayerState({ ...playerState, volume: newVolume });
        if (audioRef.current) {
            audioRef.current.volume = newVolume / 100;
        }
    }

    const switchTrack = (direction: 'next' | 'previous') => {
        let newTrackIndex = currentTrack;
        if (direction === 'next') {
            newTrackIndex = (currentTrack + 1) % sampleTrack.length;
        } else if (direction === 'previous') {
            newTrackIndex = (currentTrack - 1 + sampleTrack.length) % sampleTrack.length;
        }
        setCurrentTrack(newTrackIndex);

    const newTrack = sampleTrack[newTrackIndex];
    setPlayerState({
        ...playerState,
        currentTrack: newTrack,
        duration: newTrack.duration,
        isFavorite: newTrack.isAFavorite,
        nameTrack: newTrack.title,
        nameArtist: newTrack.name,
        lyricks: newTrack.lyricks,
        imageUrl: newTrack.imageUrl,
        src: newTrack.src
    });
    }

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.src = playerState.src || '';
            if (playerState.isPlaying) {
                audioRef.current.play().catch((error) => {
                    console.error("Error playing audio:", error);
                });
            }
        }
    }, [playerState.src, playerState.isPlaying]);

    const handleTrackEnd = () => {
        if ( playerState.repeat ) {
            if(audioRef.current){
                audioRef.current?.play();
                audioRef.current!.currentTime = 0;
            }
            
        } else {
            switchTrack('next');
        }
    }

    return (
        <div className="playerState">
            <audio ref={audioRef} src={playerState.src || undefined} onEnded={handleTrackEnd} />
            <div className="track-info">
                <div className="image-container">
                    {playerState.imageUrl && <img className="image" src={playerState.imageUrl} alt="Track Image" />}
                </div>
                <div className="track-details">
                    {playerState.nameTrack && <p className="track-name">{playerState.nameTrack}</p>}
                    {playerState.nameArtist && <p className="artist-name">{playerState.nameArtist}</p>}
                </div>
            </div>
            <div className="controls">
                <button onClick={() => switchTrack('previous')}>
                    Previous Track
                </button>
                <button onClick={togglePlay}>
                    {playerState.isPlaying ? 'Pause' : 'Play'}
                </button>
                 <button onClick={() => switchTrack('next')}>
                    Next Track
                </button>
                <button onClick={() => setPlayerState({ ...playerState, isFavorite: !playerState.isFavorite })}>
                    {playerState.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                <button onClick={ () => setPlayerState({ ...playerState, repeat: !playerState.repeat })}> 
                    {playerState.repeat ? 'Repeat' : 'Repeat Off'}
                </button>
            </div>
            <div className="additional-controls">
                <button onClick={() => setPlayerState({ ...playerState, lyricks: playerState.lyricks ? null : 'Sample lyrics...' })}>
                    {playerState.lyricks ? 'hide Lyrics' : 'show Lyrics'}
                </button>
                <input type="range" min="0" max="100" value={playerState.volume} onChange={handleVolumeChange} />
            </div>
        </div>
    )
}