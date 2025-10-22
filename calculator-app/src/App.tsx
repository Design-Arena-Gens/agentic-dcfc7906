import { useState } from 'react'
import './App.css'
import { Delete } from 'lucide-react'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false)

  const handleNumber = (num: string) => {
    if (shouldResetDisplay) {
      setDisplay(num)
      setShouldResetDisplay(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleDecimal = () => {
    if (shouldResetDisplay) {
      setDisplay('0.')
      setShouldResetDisplay(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (op: string) => {
    if (previousValue !== null && operation !== null && !shouldResetDisplay) {
      calculate()
    }
    setPreviousValue(display)
    setOperation(op)
    setShouldResetDisplay(true)
  }

  const calculate = () => {
    if (previousValue === null || operation === null) return

    const prev = parseFloat(previousValue)
    const current = parseFloat(display)
    let result = 0

    switch (operation) {
      case '+':
        result = prev + current
        break
      case '-':
        result = prev - current
        break
      case '×':
        result = prev * current
        break
      case '÷':
        result = current !== 0 ? prev / current : 0
        break
      case '%':
        result = prev % current
        break
    }

    setDisplay(result.toString())
    setPreviousValue(null)
    setOperation(null)
    setShouldResetDisplay(true)
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setShouldResetDisplay(false)
  }

  const toggleSign = () => {
    setDisplay((parseFloat(display) * -1).toString())
  }

  const percentage = () => {
    setDisplay((parseFloat(display) / 100).toString())
  }

  const backspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  const buttons = [
    { label: 'C', onClick: clear, className: 'bg-gray-300 hover:bg-gray-400 text-gray-800' },
    { label: '+/-', onClick: toggleSign, className: 'bg-gray-300 hover:bg-gray-400 text-gray-800' },
    { label: '%', onClick: percentage, className: 'bg-gray-300 hover:bg-gray-400 text-gray-800' },
    { label: '÷', onClick: () => handleOperation('÷'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '7', onClick: () => handleNumber('7'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '8', onClick: () => handleNumber('8'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '9', onClick: () => handleNumber('9'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '×', onClick: () => handleOperation('×'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '4', onClick: () => handleNumber('4'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '5', onClick: () => handleNumber('5'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '6', onClick: () => handleNumber('6'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '-', onClick: () => handleOperation('-'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '1', onClick: () => handleNumber('1'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '2', onClick: () => handleNumber('2'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '3', onClick: () => handleNumber('3'), className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '+', onClick: () => handleOperation('+'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '0', onClick: () => handleNumber('0'), className: 'bg-gray-700 hover:bg-gray-600 text-white col-span-2' },
    { label: '.', onClick: handleDecimal, className: 'bg-gray-700 hover:bg-gray-600 text-white' },
    { label: '=', onClick: calculate, className: 'bg-orange-500 hover:bg-orange-600 text-white' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 border border-gray-800">
          <div className="mb-6">
            <div className="bg-gray-800 rounded-2xl p-6 mb-4 relative">
              <button
                onClick={backspace}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                aria-label="Backspace"
              >
                <Delete size={20} />
              </button>
              <div className="text-right">
                {operation && previousValue && (
                  <div className="text-gray-500 text-sm mb-1">
                    {previousValue} {operation}
                  </div>
                )}
                <div className="text-white text-5xl font-light overflow-x-auto">
                  {display}
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            {buttons.map((button, index) => (
              <button
                key={index}
                onClick={button.onClick}
                className={`${button.className} rounded-2xl py-6 text-2xl font-medium transition-all duration-200 transform active:scale-95 shadow-lg`}
              >
                {button.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-6 text-gray-400 text-sm">
          Modern Calculator
        </div>
      </div>
    </div>
  )
}

export default App
