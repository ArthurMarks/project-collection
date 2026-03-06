import Image from "next/image"

interface ArrivalProps {
    map: string | null
}

export default function Arrival({ map }: ArrivalProps) {
    return (
        <>
            <Image 
                src={`/images/maps/${map}/${map == 'error' ? 'rock' : 'arrival'}.png`}
                alt="arrival"
                width={100}
                height={100}
            />
        </>
    )
}
