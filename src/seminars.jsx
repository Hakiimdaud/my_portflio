function Seminar(props) {
    return (
        <div>
        <div>

            <div className={` ${props.bgcolor} border-2 border-blue-400 text-white w-[300px] overflow-hidden mb-10 mt-10 rounded-2xl shadow-md hover:shadow-xl transition duration-300`}>
                <img className="w-full h-[190px]" src={props.projectImg} alt="" />
                <h1 className="text-3xl font-bold text-white p-2 px-2 text-center">{props.projectTitle}</h1>
                <p className="p-2 text-center">{props.textt}</p>
            </div>
        </div>
        </div>
    )
}

export default Seminar