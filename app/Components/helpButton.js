'use client'
import { Button, Dialog, DialogBackdrop, DialogPanel, DialogTitle, Input } from '@headlessui/react'


import { useState } from "react"

export default function HelpButton({openModal}) {

    const [isModalOpen, setModalOpen] = useState(false);

    const handleOpenModal = () => {
        setModalOpen(true);
    }

    const handleCloseModal = () => {
        setModalOpen(false);
    }


    const boxItems = [{
            id: 0,
            name: 'Product'
        },
        { id: 1,
            name: 'Information',
    
        },{
            id: 2,
            name: 'Support'
        },
        { id: 3,
            name: 'Brand assets',
    
        },{
            id: 4,
            name: 'Consultation'
        },
        { id: 5,
            name: 'Dresses for summer',
    
        }
      ];

     
    
    
        const boxList = boxItems.map(item =>{
            return (
                <div key={item.id}  className='transition duration-300 text-nowrap cursor-pointer font-medium text-[#FCFCFC] text-[18px]  focus:bg-[#FFFFFF33] active:bg-[#FFFFFF4D] bg-[#FFFFFF1A] hover:border hover:border-[#D9D9D9] hover:bg-[#FFFFFF33] border border-transparent rounded-[10px] p-[12px]
'>
                    {item.name}
                </div>
            )
            
        })

    return (
        <>
        <button onClick={handleOpenModal} className="fixed cursor-pointer bottom-20 left-1/2 -translate-x-1/2 flex items-center justify-center text-white py-[10px] px-[16px] rounded-[30px] bg-[#1632CD] shadow-[0px_0px_30px_1px_rgba(242,244,252,0.5)]  gap-[8px]">
            <p>
                Ai powered search
            </p>
            
                <img src="/search.png"></img>
            
        </button>
        <Dialog open={isModalOpen} as="div" className="relative z-10 focus:outline-none" onClose={handleCloseModal}>
         <DialogBackdrop
        transition
        className="fixed inset-0 bg-[#00000080]/50 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto overflow-x-hidden">
          <div className="flex min-h-full items-center justify-center sm:py-[56px]">
            <DialogPanel
              transition
              className="w-full sm:max-w-[92.6%]  h-screen   sm:h-[780px]   sm:min-h-[740px] flex flex-col content-between text-white text-center sm:rounded-[20px] bg-cover bg-center bg-[#02092E] bg-[url('/gradientbg.png')] sm:border-[#FCFCFC] sm:border px-[24px] py-[20px] duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 justify-between"
            >
                
              <div className='flex justify-between items-center transition duration-100'>
                <button onClick={handleCloseModal} className='hover:scale-110 cursor-pointer'>
                    <img src='/leftarrow.png' className='hidden sm:block'/>
                    <div className='cursor-pointer sm:hidden flex-col self-start items-center justify-center start-0 w-[64px] h-[25.85px]'>
                    <p className='font-bold text-[9.28px] text-[#FCFCFC]'>Powered by</p>
                    <img src='lightlogo.png' className=''/>
                </div>
                </button>
                <button onClick={handleCloseModal} className='hover:scale-110 cursor-pointer'>
                    <img src='/closesign.png'/>
                </button>
              </div>

              <div className='gap-[48px] self-center w-full sm:w-[480px] items-center justify-center flex flex-col'>
                <h1 className='sm:text-[32px] text-3xl text-wrap text-center'>Hello, what are you looking for today?</h1>
                <div className='flex sm:flex-wrap items-center justify-center gap-[16px]'>
                  {boxList}
                </div>
              </div>

              <div className='flex sm:items-center sm:justify-center flex-col w-full'>
                <div classname='w-full'>
                    <div className='self-center transition duration-500 focus-within:border-2 focus-within:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.6)] flex gap-[12px] p-[16px] bg-[#DEE3FF] border border-[#FCFCFC] min-h-[120px] max-h-[200px] sm:w-[480px] w-full rounded-[10px]'>
                        <textarea placeholder='Ask anything...' className='fade-scroll relative overflow-hidden w-full focus:outline-none resize-none placeholder-[#444E85] text-[#0A1444] '/>

                        <button className="hover:scale-105 transition duration-300 cursor-pointer self-end h-[32px] w-[32px] flex items-center justify-center p-2 rounded-full bg-[linear-gradient(360deg,#0A186A_0%,#142FD0_100%)] text-white shrink-0">
                            <img src='/microphone.png' className='w-auto h-auto  transition-all duration-500 ease-in-out'/>
                        </button>

                    </div>
                </div>
                
                <div className='cursor-pointer hidden sm:flex flex-col self-start items-center justify-center start-0 w-[64px] h-[25.85px]'>
                    <p className='font-bold text-[9.28px] text-[#011378]'>Powered by</p>
                    <img src='logo.png' className=''/>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
        </>
    )
}