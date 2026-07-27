import React, { useEffect, useMemo, useState } from 'react'

const DAY_NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
const MONTH_NAMES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

const formatDateTime = (date) => {
    const day = DAY_NAMES[date.getDay()]
    const month = MONTH_NAMES[date.getMonth()]
    const dayOfMonth = date.getDate()

    let hours = date.getHours()
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const ampm = hours >= 12 ? 'PM' : 'AM'

    hours = hours % 12
    if (hours === 0) hours = 12

    return `${day} ${month} ${dayOfMonth} ${hours}:${minutes}${ampm}`
}

const DateTime = () => {
    const [now, setNow] = useState(new Date())

    useEffect(() => {
        const intervalId = setInterval(() => {
            setNow(new Date())
        }, 1000 * 30)

        return () => clearInterval(intervalId)
    }, [])

    const formatted = useMemo(() => formatDateTime(now), [now])

    return (
        <div>
            {formatted}
        </div>
    )
}

export default DateTime
