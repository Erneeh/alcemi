export default function MainCard() {
    return(
        <>
        <div className="w-full h-[549px] px-[44px] flex-col flex content-between brightness-55 justify-around bg-cover bg-opacity-50 bg-bottom bg-[url('/background.png')]    ">
            <div>
                <p className="text-6xl text-white">Biggest discounts<br/>this season</p>
            </div>
            <div>
                <button className="px-[32px] bg-sky-100 w-[328px] h-[52px] font-bold text-[20px]">
                    View sale
                </button>
            </div>
        </div>
        </>
    )
}