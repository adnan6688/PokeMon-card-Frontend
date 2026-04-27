import { useQuery } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { allFilterOptions, getProducts } from './allProduct'



const SkeletonCard = () => {
    return (
        <div className="bg-white rounded-[20px] shadow-sm p-4 flex flex-col h-full border border-gray-50 animate-pulse">

            {/* Image Skeleton */}
            <div className="w-full aspect-4/5 bg-gray-200 rounded-[15px] shrink-0" />

            {/* Text Skeleton */}
            <div className="mt-2 flex flex-col gap-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/3 mt-auto" />
            </div>

        </div>
    );
};




export default function AllCards() {


    const [click, setClick] = useState<string | "">('')
    const [selectedRarity, setSelectedRarity] = useState<string>('');
    const [currentPage, setCurrentPage] = useState<number>(1)

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(16);

    const options = [20, 30, 40, 50, 60, 70];


    const { data } = useQuery({
        queryKey: ['filter'],
        queryFn: allFilterOptions,
    });


    const { data: allProudctsData, isLoading: allDataLoading } = useQuery({
        queryKey: ['all-data-get', click, selectedRarity, currentPage, value],
        queryFn: () => getProducts(currentPage, value, click, selectedRarity)
    })


    console.log("allProudctsData", allProudctsData)


    return (
        <div className="min-h-screen sm:max-w-294 px-2 mx-auto py-10">

            <div className=' mb-3 sm:mb-6'>
                <h1 className='font-bold text-2xl  sm:text-[32px]'>All Cards</h1>
            </div>

            <div className='flex sm:flex-row flex-col gap-4'>
                <div className='w-full sm:w-1/4  p-2 sm:p-5 border border-[#D1D5DB] rounded-lg'>


                    <div>
                        <h1 className=' font-bold text-[16px]'>Card Types</h1>
                        <h2 className=' text-[12px] text-[#4D6599]'>Filter by elemental energy</h2>

                        <div className='flex flex-col gap-1 mt-1'>
                            {
                                data?.data?.types?.map((item: string, k: number) => {
                                    const isActive = click === item;

                                    return (
                                        <div
                                            key={k}
                                            onClick={() => setClick(item)}
                                            className={`cursor-pointer px-3 py-2 rounded-lg transition-all duration-300 ease-in-out
          ${isActive ? 'bg-blue-100 translate-x-2' : 'bg-transparent'}
          `}
                                        >
                                            <h1
                                                className={`text-sm font-medium transition-all duration-300
            ${isActive ? 'text-[#2463EB]' : 'text-black'}
            `}
                                            >
                                                {item}
                                            </h1>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </div>

                    <div className='flex mt-3 flex-col gap-y-3 sm:gap-y-6'>

                    </div>

                    <div className='mt-2'>
                        <h1 className='font-bold text-[20px]'>Rarity</h1>
                        <h2 className='text-[#4D6599] text-[12px]'>Browse by card scarcity</h2>
                    </div>

                    <div className='flex flex-col gap-4 mt-5'>
                        {/* rarities */}

                        <div className='flex flex-col gap-2 mt-1'>
                            {
                                data?.data?.rarities?.map((item: string, k: number) => {
                                    const isActive = selectedRarity === item;

                                    return (
                                        <div
                                            key={k}
                                            onClick={() => setSelectedRarity(item)}
                                            className={`px-3 py-2 rounded-lg cursor-pointer transition-all duration-300 ease-in-out
        ${isActive ? 'bg-purple-200 translate-x-2' : ''}
        `}
                                        >
                                            <h1
                                                className={`text-sm font-medium transition-all duration-300
          ${isActive ? 'text-purple-800' : ''}
          `}
                                            >
                                                {item}
                                            </h1>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </div>

                    <div className='w-full mt-3'>
                        <button onClick={() => {
                            setClick("")
                            setSelectedRarity("")
                        }} className='text-[#2463EB]  w-full py-2.25 font-semibold cursor-pointer text-sm rounded-lg px-8 border border-[#2463EB]'>Clear All Filters</button>
                    </div>

                </div>

                <div className='w-full  sm:w-3/4'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
                        {
                            allDataLoading
                                ? Array.from({ length: 8 }).map((_, i) => (
                                    <SkeletonCard key={i} />
                                )) : !allProudctsData?.data?.length ? <div className="flex col-span-full min-h-80 flex-col items-center justify-center py-20 text-center">

                                    {/* Icon */}
                                    <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                                        <span className="text-4xl">📦</span>
                                    </div>

                                    {/* Title */}
                                    <h1 className="text-xl font-semibold text-gray-800">
                                        No Card Found
                                    </h1>

                                    {/* Subtitle */}
                                    <p className="text-gray-500 mt-2 text-sm max-w-xs">
                                        No items available right now. Try changing your filters or check back later.
                                    </p>

                                    {/* Button (optional) */}
                                    <button className="mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                                        Refresh
                                    </button>

                                </div>
                                    : allProudctsData?.data?.map((item, key: number) => (
                                        <Link key={key} to={`/cardDetails/${item._id}`} className="group block h-full">
                                            <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg p-3 flex flex-col h-full transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-[1.01] border border-gray-100">

                                                {/* Image */}
                                                <div className="w-full aspect-4/5 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                                                    <img
                                                        src={item?.image}
                                                        alt={item?.name}
                                                        className="w-full  object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                </div>

                                                {/* Content */}
                                                <div className="mt-2 flex flex-col grow">
                                                    <h1 className="text-sm text-gray-900 font-semibold leading-snug line-clamp-2 min-h-9">
                                                        {item?.name}
                                                    </h1>

                                                    <p className="text-gray-500 text-xs mt-auto">
                                                        ME: Ascended Heroes
                                                    </p>
                                                </div>

                                            </div>
                                        </Link>
                                    ))
                        }
                    </div>





                    <div className='flex  items-center justify-end flex-wrap mt-5 gap-2'>
                        <div className="w-32 relative">
                            {/* Selected Box */}
                            <div
                                onClick={() => setOpen(!open)}
                                className="px-4 py-2 bg-white border rounded-lg shadow-sm flex justify-between items-center cursor-pointer"
                            >
                                <span>{value}</span>
                                <span className="text-gray-500">▼</span>
                            </div>

                            {/* Options */}
                            {open && (
                                <div className="absolute mt-2 w-full bg-white border rounded-lg shadow-lg overflow-hidden z-10">
                                    {options.map((item) => (
                                        <div
                                            key={item}
                                            onClick={() => {
                                                setValue(item);
                                                setOpen(false);
                                            }}
                                            className="px-4 py-2 hover:bg-blue-100 cursor-pointer transition"
                                        >
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-end  gap-4">
                            {/* Left Arrow */}
                            <button
                                disabled={allProudctsData?.meta?.currentPage === 1}
                                onClick={() => setCurrentPage(currentPage - 1)}
                                className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            {/* Right Arrow */}
                            <button
                                disabled={
                                    currentPage === allProudctsData?.meta?.totalPages
                                }
                                onClick={() => setCurrentPage((prev) => prev + 1)}
                                className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight size={20} />
                            </button>

                        </div>
                    </div>
                </div>



            </div>

        </div>
    )
}
