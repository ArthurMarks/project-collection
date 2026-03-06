import Image from "next/image"

interface PlayerProps {
    skin: string
    pos: string
}

export default function Player({ skin, pos }: PlayerProps) {
    return (
        <>
            <Image 
                src={`/images/skins/${skin}/${pos}.png`}
                alt="player"
                width={100}
                height={100}
            />
        </>
    )
}
