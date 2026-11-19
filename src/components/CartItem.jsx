import { Link } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function CartItem({ line }) {
  const { changeQty, removeFromCart, changeNote } = useCart();
  const { user } = useAuth();
  const { item, qty, note } = line;

  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button type="button" onClick={() => changeQty(item.id, -1)}>
          −
        </button>
        <span>{qty}</span>
        <button type="button" onClick={() => changeQty(item.id, 1)}>
          +
        </button>
      </div>
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      <button
        type="button"
        className="link danger"
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>
      {user ? (
        <textarea
          className="cart-note"
          rows={2}
          placeholder="Note for this item (e.g. no sambal, less sugar)"
          value={note}
          onChange={(e) => changeNote(item.id, e.target.value)}
        />
      ) : (
        <p className="muted cart-note-login">
          <Link to="/login" state={{ from: "/cart" }}>
            Log in
          </Link>{" "}
          to add notes
        </p>
      )}
    </li>
  );
}

export default CartItem;
