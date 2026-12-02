import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const formatRuPhone = (rawValue) => {
  let digits = rawValue.replace(/\D/g, '')

  if (!digits) return ''
  if (digits.startsWith('8')) {
    digits = '7' + digits.slice(1)
  } else if (!digits.startsWith('7')) {
    digits = '7' + digits
  }

  digits = digits.slice(0, 11) // 7 + 10 raqam

  let formatted = '+7'
  const rest = digits.slice(1)

  if (rest.length > 0) {
    formatted += ` (${rest.slice(0, 3)}`
    if (rest.length >= 3) formatted += ')'
  }
  if (rest.length > 3) {
    formatted += ` ${rest.slice(3, 6)}`
  }
  if (rest.length > 6) {
    formatted += ` - ${rest.slice(6, 8)}`
  }
  if (rest.length > 8) {
    formatted += ` - ${rest.slice(8, 10)}`
  }

  return formatted
}

const LoginPages = () => {
  const [activeTab, setActiveTab] = useState('phone') // 'email' | 'phone'
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('+7 (987) 345 - 67 - 49')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const navigate = useNavigate()

  const phoneDigitsCount = phone.replace(/\D/g, '').length
  const isPhoneValid = phoneDigitsCount === 11

  const handlePhoneChange = (e) => {
    setPhone(formatRuPhone(e.target.value))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (activeTab === 'phone') {
      console.log({ activeTab, phone, password, rememberMe })
    } else {
      console.log({ activeTab, email, password, rememberMe })
    }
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
        <div className="w-full max-w-[380px] bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 pb-6">
            {/* Tablar: Электронная почта / Номер телефона */}
            <div className="grid grid-cols-2 border-b border-gray-200 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('email')}
                className={`pb-3 text-[14px] font-medium text-center transition-colors border-b-2 -mb-[1px] ${
                  activeTab === 'email'
                    ? 'text-[#5B4EC9] border-[#5B4EC9]'
                    : 'text-[#1C1C1E] border-transparent'
                }`}
              >
                Электронная почта
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('phone')}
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
              {activeTab === 'phone' ? (
                <>
                  {/* Telefon input (floating label + maska + yashil galochka) */}
                  <div className="relative pt-1">
                    <label
                      htmlFor="phone-input"
                      className="absolute left-3 -top-1.5 bg-white px-1.5 text-[12px] text-gray-500 select-none"
                    >
                      Телефон <span className="text-red-500">*</span>
                    </label>

                    <div className="relative flex items-center">
                      <input
                        id="phone-input"
                        type="tel"
                        required
                        value={phone}
                        onChange={handlePhoneChange}
                        placeholder="+7 (987) 345 - 67 - 49"
                        className="w-full h-[50px] pl-3.5 pr-11 rounded-lg border border-gray-300 text-[15px] text-[#1C1C1E] outline-none focus:border-[#5B4EC9]"
                      />

                      {isPhoneValid && (
                        <span
                          aria-label="Корректный номер"
                          className="absolute right-3 w-6 h-6 rounded-full bg-[#52B75B] flex items-center justify-center text-white"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Электронная почта input */}
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=" "
                      className="w-full h-[46px] px-3.5 rounded-lg border border-gray-300 text-[15px] text-[#1C1C1E] outline-none focus:border-[#5B4EC9]"
                    />
                    {!email && (
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] text-gray-500">
                        Электронная почта <span className="text-red-500">*</span>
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
                      className="w-full h-[46px] px-3.5 rounded-lg border border-gray-300 text-[15px] text-[#1C1C1E] outline-none focus:border-[#5B4EC9]"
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
                </>
              )}

              {/* Войти tugmasi */}
              <button
                type="submit"
                className="w-full h-[46px] rounded-lg bg-[#5B4EC9] hover:bg-[#4d40b8] active:scale-[0.99] text-white text-[15px] font-medium transition mt-2"
              >
                Войти
              </button>
            </form>
          </div>

          {/* Pastki qism: Нет аккаунта? Зарегистрироваться */}
          <div className="border-t border-gray-200 py-4 px-5 text-center text-[14px]">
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