'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function GoTo() {

  const path = usePathname()

  return (
    <div className='goto'>
        {path == '/' && (
                <>
                    <Link href={'/dashboard?register=true'}>
                        <p>Sign Up</p>
                    </Link>
                    <Link href={'/dashboard'}>
                        <button>Login &rarr;</button>
                    </Link>
                </>
            )}
      
    </div>
  )
}
