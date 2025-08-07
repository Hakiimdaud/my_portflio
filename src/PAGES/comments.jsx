function Comments(props) {
    return (
        <div>

            <div className={` ${props.bgcolor} border-2 border-blue-400 text-white sm:w-[600px] w-[345px] h-[250px] mb-10 sm:flex grid-cols-1 sm:gap-4 items-center shadow-md hover:shadow-xl transition duration-300`}>
                <img className="sm:w-[350px] w-[100px] sm:h-[190px] h-[100px] rounded-full p-2" src={props.commentImg} alt="" />
                <div className="">
                <h1 className="text-3xl font-bold text-white px-2">{props.commentTitle}</h1>
                <p className="p-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, eum nihil soluta nemo sint earum.</p>
                </div>
            </div>
        </div>
    )
}

export default Comments