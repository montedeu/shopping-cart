const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
    return (
        <div className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
                <h3>{item.name}</h3>
                <p>${item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                <button onClick={() => onRemove(item.id)}>Remove</button>
            </div>
        </div>
    );
}

export default CartItem;