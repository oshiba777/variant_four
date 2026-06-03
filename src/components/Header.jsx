import "./Header.css";

function Header(){
    return(
        <header className="header">
           <p>New Products</p>
            <h1>Popular Products</h1>

            <ul className="list">
                <li className="red">Recent arrival</li>
                <li>best sellers</li>
                <li>special offers</li>
                <li>featured in</li>
            </ul>
        </header>
    )
}

export default Header