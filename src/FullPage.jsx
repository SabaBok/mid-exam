import { useState } from 'react'
import Input from './Components/Input'
import Result from './Components/Result'

function FullPage() {
	const [age, setAge] = useState({ year: '--', month: '--', day: '--' })

	return (
		<main className='bg-[#dbdbdb] w-full min-h-screen flex justify-center items-center'>
			<section className='flex flex-col gap-5 max-w-[700px] w-[90%] min-w-[300px] bg-white p-10 rounded-bl-[10px] rounded-tl-[10px] rounded-tr-[10px] rounded-br-[100px]'>
				<Input setAge={setAge}></Input>

				<Result age={age}></Result>
			</section>
		</main>
	)
}

export default FullPage
