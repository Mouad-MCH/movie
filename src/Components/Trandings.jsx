
const Trandings = ({number , poster}) => {
    return (
        <div>
            <div className="tranding">
                <span>{number}</span>
                <img src={poster} alt="poster" />
            </div>

        </div>
    )
}

export default Trandings
