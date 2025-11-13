export default function Result({age}) {
	//const [age,setAge] = useState({year:'--',month:'--',day:'--'})

	return (
		<div>
			<div className='flex gap-px items-center'>
				<h3 className='text-[#854dff] font-extrabold text-[45px]'>{age.year}</h3>
				<p className='font-extrabold text-[35px]'>Years</p>
			</div>

			<div className='flex gap-px items-center'>
				<h3 className='text-[#854dff] font-extrabold text-[45px]'>{age.month}</h3>
				<p className='font-extrabold text-[35px]'>months</p>
			</div>

			<div className='flex gap-px items-center'>
				<h3 className='text-[#854dff] font-extrabold text-[45px]'>{age.day}</h3>
				<p className='font-extrabold text-[35px]'>days</p>
			</div>
		</div>
	)
}
