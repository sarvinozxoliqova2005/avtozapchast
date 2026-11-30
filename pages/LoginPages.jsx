import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const LoginPages = () => {
  const [activeTab, setActiveTab] = useState('email') // 'email' | 'phone'
  const [loginValue, setLoginValue] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log({ activeTab, loginValue, password, rememberMe })
  }

  return (
    <div className="min-h-screen w-full bg-[#F4F4F6] flex flex-col">
      {/* Tepada Header */}
      <header className="w-full bg-white px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-[#1C1C1E] p-1 hover:opacity-70"
            aria-label="Назад"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-[18px] font-medium text-[#1C1C1E]">Вход</h1>
        </div>

        <button
          type="button"
          className="text-[#4E4C67] p-1 hover:opacity-70"
          aria-label="Поиск"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
          </svg>
        </button>
      </header>

      {/* Asosiy oq kartochka */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[500px] h-[450px] bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 pb-6">
            {/* Tablar: Электронная почта / Номер телефона */}
            <div className="grid grid-cols-2 border-b border-gray-200 mb-15">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('email')
                  setLoginValue('')
                }}
                className={`pb-5 text-[14px] font-medium text-center transition-colors border-b-2 -mb-[1px] ${
                  activeTab === 'email'
                    ? 'text-[#5B4EC9] border-[#5B4EC9]'
                    : 'text-[#1C1C1E] border-transparent'
                }`}
              >
                Электронная почта
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('phone')
                  setLoginValue('')
                }}
                className={`pb-3 text-[14px] font-medium text-center transition-colors border-b-2 -mb-[1px] ${
                  activeTab === 'phone'
                    ? 'text-[#5B4EC9] border-[#5B4EC9]'
                    : 'text-[#1C1C1E] border-transparent'
                }`}
              >
                Номер телефона
              </button>
            </div>

            {/* Forma */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email yoki Telefon input */}
              <div className="relative">
                <input
                  type={activeTab === 'email' ? 'email' : 'tel'}
                  required
                  value={loginValue}
                  onChange={(e) => setLoginValue(e.target.value)}
                  placeholder=" "
                  className="peer w-full h-[46px] px-3.5 rounded-lg border border-gray-300 text-[15px] text-[#1C1C1E] outline-none focus:border-[#5B4EC9]"
                />
                {!loginValue && (
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-gray-500">
                    {activeTab === 'email' ? 'Электронная почта ' : 'Номер телефона '}
                    <span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Parol input */}
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder=" "
                  className="peer w-full h-[46px] px-3.5 rounded-lg border border-gray-300 text-[15px] text-[#1C1C1E] outline-none focus:border-[#5B4EC9]"
                />
                {!password && (
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-gray-500">
                    Пароль<span className="text-red-500">*</span>
                  </span>
                )}
              </div>

              {/* Запомнить меня va Я забыл свой пароль */}
              <div className="flex items-center justify-between pt-1 pb-2 text-[13px]">
                <label className="flex items-center gap-2.5 cursor-pointer select-none text-[#1C1C1E]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#5B4EC9]"
                  />
                  <span>Запомнить меня</span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-[#5B4EC9] hover:underline"
                >
                  Я забыл свой пароль
                </Link>
              </div>

              {/* Войти tugmasi */}
              <button
                type="submit"
                className="w-full h-[46px] rounded-lg bg-[#5B4EC9] hover:bg-[#4d40b8] active:scale-[0.99] text-white text-[15px] font-medium transition"
              >
                Войти
              </button>
            </form>
          </div>

          {/* Pastki qism: Нет аккаунта? Зарегистрироваться */}
          <div className="border-t border-gray-200 py-4 px-5  text-center text-[14px]">
            <span className="text-[#1C1C1E]">Нет аккаунта? </span>
            <Link
              to="/register"
              className="text-[#5B4EC9] font-medium hover:underline"
            >
              Зарегистрироваться
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPages