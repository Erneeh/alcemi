import Link from "next/link";

export default function Header() {

    const headerLinks = [{
        id: 0,
        name: 'PRODUCTS'
    },
    { id: 1,
        name: 'ABOUT',

    },{
        id: 2,
        name: 'FAQ'
    }];


    const navList = headerLinks.map(link =>{
        return (
            <li key={link.id}>
                <Link href={'/' + link.id}>{link.name}</Link>
            </li>
        )
        
    })
    return (
        <>
        <div className="w-full h-[56px] flex justify-between items-center px-[20px] border-b-1 border-gray-100">
            <div className="leading-none">eshop<br/>logo</div>
            <nav>
                <ul className="flex justify-between gap-[40px]">
                    {navList}
                </ul>
            </nav>
        </div>
        </>
    )
}