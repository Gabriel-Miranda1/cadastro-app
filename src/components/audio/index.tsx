"use client";

import YouTube from "react-youtube";
import { useState } from "react";

export default function Audio() {
    const [isPlaying, setIsPlaying] = useState(false); // Define o estado para controlar se está tocando ou não
    const [player, setPlayer] = useState<any>(null); // Define o estado para armazenar o player do YouTube

    const onPlayerReady = (event: any) => {
        setPlayer(event.target); // Salva o player para controle posterior
    };

    const togglePlay = () => {
        if (isPlaying) {
            player.pauseVideo();
        } else {
            player.playVideo();
        }
        setIsPlaying(!isPlaying);
    };

    const opts = {
        height: "0", // Oculta o vídeo
        width: "0",
        playerVars: {
            autoplay: 0,
            controls: 0, // Remove os controles do player
        },
    };

    return (
        <div className="bg-gradient-to-b from-gray-700 to-white rounded-lg drop-shadow p-2 w-48 fixed bottom-4 right-4">
            <div className="flex flex-col justify-center items-center">
                <img
                    className="rounded-lg aspect-square w-24"
                    src={
                        isPlaying
                            ? "https://media.tenor.com/QJ7OYh157fcAAAAM/sonic.gif" // GIF animado
                            : "https://i.ytimg.com/vi/kw_9Rl8aSoM/hqdefault.jpg" // Imagem estática
                    }
                    alt="No Gun - Young Khi"
                />
                <p className="mt-2 font-semibold text-sm text-gray-600 text-center">oui</p>
                <p className="font-semibold text-xs text-gray-600 text-center">Jeremih</p>
            </div>
            <div className="flex flex-col justify-center items-center my-2">
                <YouTube videoId="kw_9Rl8aSoM" opts={opts} onReady={onPlayerReady} />
                <button
                    onClick={togglePlay}
                    className="aspect-square bg-transparent border-2 border-white flex justify-center items-center rounded-full p-2 shadow-lg mt-2"
                >
                    {isPlaying ? (
                        // Ícone de pause
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                            <path fill="white" d="M6 4h4v16H6zm8 0h4v16h-4z" />
                        </svg>
                    ) : (
                        // Ícone de play
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24">
                            <path fill="white" d="M8 5v14l11-7z" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}