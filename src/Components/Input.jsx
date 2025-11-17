import { useEffect, useState } from 'react'

export default function Input({ setAge }) {
	const [dates, setDates] = useState({
		year: 0,
		month: 0,
		day: 0
	})

	const [inpError, setInpError] = useState([false, false, false])

	function handleError(error) {
		alert(error)
	}

	function handleSubmit(e) {
		e.preventDefault()
		let currYear = new Date().getFullYear()

		const day = Number(e.target.day.value)
		const month = Number(e.target.month.value)
		const year = Number(e.target.year.value)

		//console.log(year,month,day)
		if (day < 0 || day > 31) { handleError('invalid day'); return }
		if (month < 0 || month > 12) { handleError('invalid month'); return }
		if (year < 0 || year > currYear) { handleError('invalid year'); return }

		setDates({
			day: day,
			month: month,
			year: year
		})
	}
	useEffect(() => {
		function calculateAge() {
			let { year, month, day } = dates

			let newDate = new Date()

			let ageYear = newDate.getFullYear() - year
			let ageMonth = (newDate.getMonth() + 1) - month
			let ageDay = newDate.getDate() - day

			if(ageDay < 0) {ageDay = newDate.getDate() - day; ageMonth++}
			if(ageMonth < 0) { ageMonth = ageMonth - (newDate.getMonth() + 1); ageYear++}
			//console.log(ageYear, ageMonth, ageDay)
			setAge({
				year: ageYear,
				month: ageMonth,
				day: ageDay
			})
		}
		calculateAge()
	}, [dates])

	return (
		<section className='flex justify-center items-center'>
			<form className='flex gap-4 flex-col' onSubmit={() => handleSubmit(event)}>
				<div className='flex gap-4'>

					<div className={`${inpError[0] ? 'border border-red-500' : ''} flex flex-col`}>
						<label htmlFor="day">Day</label>
						<input type="number" placeholder='ex. 15' name='day' id='day' />
					</div>

					<div className={`${inpError[0] ? 'border border-red-500' : ''} flex flex-col`}>
						<label htmlFor="month">Month</label>
						<input type="number" placeholder='ex. 7' name='month' id='month' />
					</div>

					<div className={`${inpError[0] ? 'border border-red-500' : ''} flex flex-col`}>
						<label htmlFor="year">year</label>
						<input type="number" placeholder='ex. 2008' name='year' id='year' />
					</div>
				</div>

				<div className='flex items-center justify-between'>
					<hr className='border border-[#f0f0f0] w-full' />
					<button type='submit'>
						<img className='bg-[#854dff] rounded-full p-3 w-[60px] cursor-pointer' src="/assets/images/icon-arrow.svg" alt="dropDown" />
					</button>
				</div>
			</form>
		</section>
	)
}
