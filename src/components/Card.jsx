import './Card.css'

function Card({ card, product }) {
    return (
        <div className="card">
            <div className="card_img">
                <p>{card.sale}</p>
                <img src={card.img} alt={card.name} />
            </div>

            <div className="card-content">
                <h3>{card.name}</h3>
                <div className="price">
                    <p>{card.price_new}</p>
                    <p className='old'>{card.price_old}</p>
                </div>

                <div className="stars">
                    <img src="./img/stars.png" alt="" />
                    <img src="./img/stars.png" alt="" />
                    <img src="./img/stars.png" alt="" />
                    <img src="./img/stars.png" alt="" />
                    <img src="./img/stars.png" alt="" />
                </div>

            </div>
        </div>

    )
}

export default Card