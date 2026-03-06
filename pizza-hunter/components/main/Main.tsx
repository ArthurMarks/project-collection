interface MainProps {
    changePath: {
        main: () => void
        settings: () => void
        credits: () => void
        game: () => void
    }
}

export default function Main({ changePath }: MainProps) {
    return (
        <>
            <div className="flex justify-center items-center h-1/4 w-full">
                <h1 className="title text-8xl p-7">PIZZA HUNTER</h1>
            </div>
            <div className="flex flex-col justify-center items-center gap-10 h-3/4 w-full">
                <button className="button-main" onClick={changePath.game}>START PLAYING</button>
                <button className="button-main" onClick={changePath.settings}>SETTINGS</button>
                <button className="button-main" onClick={changePath.credits}>CREDITS</button>
            </div>
        </>
    )
}
