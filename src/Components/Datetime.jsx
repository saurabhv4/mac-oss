import { useState, useEffect } from 'react'

const Datetime = () => {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatted = now.toLocaleString('en-US', {
    weekday: 'short', // "Fri"
    month: 'short',   // "Jun"
    day: 'numeric',   // "26"
    hour: 'numeric',  // "5"
    minute: '2-digit',// "56"
    hour12: true,     // "PM"
  })
  // toLocaleString gives "Fri, Jun 26, 5:56 PM" — reshape to "Fri Jun 26 5:56 PM"
  const display = formatted.replace(',', '').replace(',', '')

  return (
    <div className="datetime">{display}</div>
  )
}

export default Datetime
