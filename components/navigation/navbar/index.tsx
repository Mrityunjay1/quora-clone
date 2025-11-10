import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Theme from './Theme'

const Navbar = () => {
    return (
        <nav className='flex-between background-light900_dark200 
        fixed z-50 w-full p-6 shadow-light-300 
        dark:shadow-none sm:px-12'>
            <Link href="/">
                <div className='flex items-center gap-2'>
                    <Image src="/images/site-logo.svg" alt="logo" width={23} height={23} />
                    <span className='h2-bold font-space-grotesk text-dark-100
                     dark:text-light-900 max-sm:hidden'>Quora</span>
                </div>
            </Link>
            <p>Global Search</p>
            <div className='flex-between gap-5'>
                <Theme />
            </div>
        </nav>
    )
}

export default Navbar
