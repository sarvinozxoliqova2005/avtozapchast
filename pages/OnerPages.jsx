import React from 'react'
import { Link } from 'react-router-dom'

const OnerPages = () => {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center px-5">
      <Link to='login' className="flex flex-col items-center gap-3">
        <img
          src="/rasm1.png"
          alt="Oner Icon"
          className="w-[83px] h-auto object-contain"
        />
        <img
          src="/onerru.png"
          alt="ONER.RU"
          className="w-[272px] max-w-full h-[41px] h-auto object-contain"
        />
      </Link>
    </div>
  )
}

export default OnerPages