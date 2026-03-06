'use client'
import { useState } from "react"
import Image from "next/image"
import { useSettings } from "../useSettings"

interface SettingsProps {
    children: React.ReactNode
}

export default function Settings({ children }: SettingsProps) {
    const { skin, changeSkin, map, changeMap, advances } = useSettings()
    const [show, setShow] = useState(false)

    return (
        <>
            <h1 className="title text-5xl p-11">Configurações</h1>
            <div className="flex">
                <button onClick={changeSkin} className="option bg-red-900 ">
                    Alterar personagem
                    <Image
                        src={`/images/skins/${skin}/right.png`}
                        alt="skin"
                        width={100}
                        height={100}
                    />
                </button>
                <button 
                    onClick={changeMap} 
                    className="option bg-red-700"
                    style={map != 'random' ? { 
                        backgroundImage: `url('images/maps/${map}/grass.png')`,
                        backgroundSize: 'cover'
                    } : undefined}
                >
                    Alterar mapa
                    <p>{map}</p>
                </button>
                {children}
            </div>
            <button className="default-theme text-5xl w-1/2 h-[100px] rounded-3xl" onClick={() => setShow(true)}>
                CONTROLS
            </button>
            {show && (
                <div className="show flex flex-col justify-center items-center gap-6 text-4xl">
                    <ul>
                        <li>WSAD e setas: movimentação</li>
                        <li>E: atalho para a posição inicial</li>
                        <li>R: atalho para resetar o mapa</li>
                        <li>ESC: atalho para o menu</li>
                    </ul>
                    <button className="w-3/4 h-1/3 bg-red-500 text-white" onClick={() => setShow(false)}>BACK</button>
                </div>
            )}
            <div className="w-1/2 default-theme text-4xl p-7">
                <p>Total de vitórias: {advances.win}</p>
                <p>Tempo jogado: {advances.t}s</p>
            </div>
        </>
    )
}
