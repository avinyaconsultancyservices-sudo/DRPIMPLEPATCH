import React, { useState } from "react";
import patchHeals from "../assets/250605_ValueProp_Heals_patch-v1749221797637.svg";
import patchNo1 from "../assets/250605_ValueProp_No1_patch-v1749221754993.svg";
import patchShrinks from "../assets/250605_ValueProp_Shrinks_patch-v1749221775630.svg";
import productImageFile from "../assets/2-min-scaled.png";

const ProductPanel = () => {
  const [patchCount, setPatchCount] = useState(48);
  const [frequency, setFrequency] = useState("one-time");
  const [plan, setPlan] = useState("30");
  const [qty, setQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showPopup, setShowPopup] = useState("");
  const [step, setStep] = useState("checkout");
  const [loadingAdd, setLoadingAdd] = useState(false);

  const [card, setCard] = useState({ holder: "", number: "", cvv: "", month: "", year: "" });
  const [shipping, setShipping] = useState({
    name: "", address: "", city: "", state:"", zip: "", country: "", phone:"", email:""
  });

  const basePrice = 14.99;
  const subscribePrice = 11.99;
  const unitPrice = frequency === "subscribe" ? subscribePrice : basePrice;
  const finalPrice = (unitPrice * qty).toFixed(2);
  const shippingCost = 4.99;

  const handleAddToCart = () => {
    setLoadingAdd(true);
    setTimeout(() => {
      const existingIndex = cartItems.findIndex(
        item => item.patchCount === patchCount && item.frequency === frequency && item.plan === plan
      );
      if (existingIndex >= 0) {
        const updated = [...cartItems];
        updated[existingIndex].qty += qty;
        setCartItems(updated);
      } else {
        setCartItems([...cartItems, { patchCount, frequency, plan, qty, unitPrice, productImage: productImageFile }]);
      }
      setCartOpen(true);
      setLoadingAdd(false);
    }, 600);
  };

  const handleRemove = index => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
  };

  const handleQtyChange = (index, value) => {
    const updated = [...cartItems];
    updated[index].qty = Math.max(1, value);
    setCartItems(updated);
  };

  const handlePay = method => {
    if (method === "Card") {
      if (!card.holder || !card.number || !card.cvv || !card.month || !card.year) {
        alert("Please fill all card fields.");
        return;
      }
    }

    setShowPopup(
      `Payment Successful ✅\nMethod: ${method}\nTotal: $${cartItems
        .reduce((sum, item) => sum + item.qty * item.unitPrice, 0)
        .toFixed(2)}`
    );
    setTimeout(() => {
      setShowPopup("");
      setStep("shipping");
    }, 1500);
  };

  const handleShipping = () => {
    if (
      !shipping.name ||
      !shipping.address ||
      !shipping.city ||
      !shipping.zip ||
      !shipping.country ||
      !shipping.phone ||
      !shipping.email
    ) {
      alert("Please complete shipping details.");
      return;
    }
    setShowPopup(
      `Order Confirmed 🎉\nShipping:\n${shipping.name}, ${shipping.address}, ${shipping.city}, ${shipping.state}, ${shipping.zip}, ${shipping.country}\nPhone: ${shipping.phone}\nEmail: ${shipping.email}`
    );
    setTimeout(() => {
      setShowPopup("");
      setStep("done");
      window.location.reload();
    }, 2000);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.qty * item.unitPrice, 0).toFixed(2);
  const total = (parseFloat(subtotal) + shippingCost).toFixed(2);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css"
      />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
        body { font-family: 'Poppins', sans-serif; }
        .product-panel { background: #fff; border-radius: 12px; padding: 14px 8px; max-width: 460px; margin: 20px auto; box-shadow: 0 8px 24px rgba(0,0,0,0.06);}
        .title { font-size: 1.8rem; font-weight: 700; color: #324a6d; }
        .subtitle { font-size: 0.9rem; color: #555; margin-bottom: 0.6em; }
        .rating { color: #f5a623; font-size: 0.95rem; margin-bottom: 20px; }
        .sub-det { margin: 20px 0; color: #324a6d; }
        .features { display: flex; gap: 20px; margin-bottom: 24px; background-color: #fff5fa; padding:10px; border-radius:12px; border: 1px solid #ddd;}
        .feat { font-size: 0.9rem; color: #333; flex: 1; text-align: center; display:flex; flex-direction:column; align-items:center; }
        .feat img { max-width:50px; margin-bottom:6px; border-radius:8px; }
        .section-label { font-weight: 600; margin: 16px 0 8px; color: #333; }
        .toggle-options { display: flex; gap: 12px; }
        .toggle-btn { flex: 1; border: 2px solid #ddd; border-radius: 8px; padding: 12px; text-align: center; cursor: pointer; transition: all 0.25s ease; background: #fff; }
        .toggle-btn:hover { border-color: #d9007b; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(217,0,123,0.2); }
        .toggle-btn.active { border-color: #d9007b; background: #fff5fa; font-weight: 600; }
        .freq-box { border: 2px solid #ddd; border-radius: 8px; padding: 12px; margin-bottom: 12px; cursor: pointer; position: relative; transition: all 0.25s ease; background: #fff; color: #324a6d; }
        .freq-box:hover { border-color: #d9007b; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(217,0,123,0.2); }
        .freq-box.active { border-color: #d9007b; background: #fff5fa; }
        .price { color: #d9007b; font-weight: bold; margin-top: 4px; }
        .radio { position: absolute; right: 16px; top: 16px; width: 18px; height: 18px; border-radius: 50%; border: 2px solid #aaa; transition: all 0.25s ease; }
        .freq-box.active .radio { background: #d9007b; border-color: #d9007b; }
        .qty-row { display: flex; align-items: center; gap: 10px; margin: 16px 0; flex-wrap: wrap; }
        .qty-controls { display: flex; align-items: center; border: 1px solid #ccc; border-radius: 20px; overflow: hidden; background:#f5f5f5; }
        .qty-controls button { background: none; border: none; padding: 8px 14px; cursor: pointer; font-size: 1rem; font-weight: bold; }
        .qty-controls span { padding: 0 14px; min-width: 30px; text-align: center; font-weight:600; }
        .add-to-cart { background: linear-gradient(135deg, #d9007b, #c2185b); color: #fff; border: none; flex: 1; border-radius: 12px; padding: 12px 22px; font-size: 1rem; font-weight: 600; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: all 0.25s ease; box-shadow: 0 2px 6px rgba(0,0,0,0.08);}
        .add-to-cart:hover { background: linear-gradient(135deg, #c2185b, #a0004a); transform: translateY(-1px); box-shadow: 0 6px 14px rgba(217,0,123,0.25);}
        .add-to-cart .divider { height: 18px; width: 1px; background: rgba(255,255,255,0.6); margin: 0 14px; }
        .add-to-cart.loading { pointer-events: none; opacity: 0.7; }
        .floating-basket { position: fixed; bottom: 20px; right: 20px; background: #d9007b; color: #fff; width: 60px; height: 60px; border-radius: 50%; display: flex; justify-content:center; align-items:center; cursor: pointer; font-weight: bold; z-index: 2000; box-shadow: 0 4px 12px rgba(0,0,0,0.25); font-size:1.5rem; }
        .overlay { position:fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.45); backdrop-filter: blur(2px); z-index:1500; display:none; }
        .overlay.active { display:block; }
        .cart-panel { padding-top:4rem; position: fixed; top: 0; right: -100%; width: 400px; max-width: 95%; height: 100%; background: #fff; box-shadow: -4px 0 12px rgba(0,0,0,0.2); padding: 20px; transition: right 0.3s ease; z-index:1600; overflow-y: auto; border-radius: 12px; }
        .cart-panel.open { right: 0; }
        .close-btn { border: none; background: transparent; font-size: 22px; cursor: pointer; float: left; margin-bottom:10px; transform: rotate(180deg);}
        .cart-product { display: flex; gap: 12px; align-items: center; padding: 10px; border-radius: 12px; margin-bottom: 12px; box-shadow: 0 1px 6px rgba(0,0,0,0.08); transition: all 0.2s ease; position: relative; }
        .cart-product:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
        .cart-product img { width: 70px; height: 70px; object-fit: cover; border-radius: 8px; }
        .cart-product-details { flex: 1; }
        .cart-product-details span { display: block; font-weight: 600; color: #324a6d; }
        .cart-qty-controls { display: flex; align-items: center; margin-top: 6px; gap:6px;}
        .cart-qty-controls button { padding: 6px 10px; font-size: 0.9rem; cursor: pointer; border-radius:12px; border:1px solid #ccc; background:#f5f5f5; font-weight:600;}
        .remove-btn { cursor: pointer; font-size: 18px; color: #c2185b; position:absolute; top:-10px; right:-10px; }
        .card-form input, .shipping-form input, select { width: 100%; padding: 10px; margin: 6px 0; border: 1px solid #ccc; border-radius: 6px; transition: all 0.2s ease; }
        .card-form input:focus, .shipping-form input:focus, select:focus { border-color: #d9007b; box-shadow: 0 0 6px rgba(217,0,123,0.3); outline:none; }
        .row { display: flex; gap: 10px; }
        .pay-btn, .confirm-btn { width: 100%; padding: 12px; margin-top: 10px; border: none; border-radius: 25px; font-weight: bold; cursor: pointer; }
        .pay-btn { background:#0070f3; color:#fff; }
        .pay-btn:hover { background:#005bb5; }
        .cart-summary { margin-top: 12px; border-top:1px solid #ccc; padding-top:10px; font-weight:600; }
        .cart-summary div { display:flex; justify-content:space-between; margin:4px 0; }
        .popup { position: fixed; top: 20%; left: 50%; transform: translateX(-50%); background: white; padding: 20px 30px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.2); z-index: 2000; font-size: 16px; font-weight: bold; white-space: pre-line; text-align:left; }
        @media(max-width:500px){ 
          .cart-panel{width:320px;} 
          .features{ flex-direction: column; margin-bottom: 12px;} 
          .qty-row{flex-direction:column;} 
          .add-to-cart{font-size:0.85rem; padding:8px 12px;} 
        }
      `}</style>

      <div className="product-panel">
        <div className="title">Dr. Pimple Patch</div>
        <div className="subtitle">The nighttime acne patch • {patchCount} patches</div>
        <div className="rating">⭐⭐⭐⭐⭐ 4886 Reviews</div>
        <div className="sub-det">Frequently copied, never matched — top-rated acne patch that visibly shrinks pimples after one use.</div>

        <div className="features">
          <div className="feat"><img src={patchNo1} alt="best-selling"/><span>The #1 best-selling acne patch</span></div>
          <div className="feat"><img src={patchShrinks} alt="shrinks"/><span>Shrinks the look of pimples in just 1 use</span></div>
          <div className="feat"><img src={patchHeals} alt="protect"/><span>Helps protect zits from picking & popping</span></div>
        </div>

        <div className="section-label">Frequency</div>
        <div className={`freq-box ${frequency==="one-time"?"active":""}`} onClick={()=>setFrequency("one-time")}><div>One-time purchase</div><div className="price">${basePrice.toFixed(2)}</div><div className="radio" /></div>
        <div className={`freq-box ${frequency==="subscribe"?"active":""}`} onClick={()=>setFrequency("subscribe")}><div>Subscribe & save</div><div className="price">${subscribePrice.toFixed(2)} (20% off)</div><div className="radio" /></div>

        {frequency==="subscribe" && <div className="toggle-options">{["30","45","60"].map(d=><div key={d} className={`toggle-btn ${plan===d?"active":""}`} onClick={()=>setPlan(d)}>{d} Days</div>)}</div>}

        <div className="qty-row">
          <div className="qty-controls">
            <button onClick={()=>setQty(Math.max(1,qty-1))}>-</button>
            <span>{qty}</span>
            <button onClick={()=>setQty(qty+1)}>+</button>
          </div>
          <button className={`add-to-cart ${loadingAdd?'loading':''}`} onClick={handleAddToCart}>
            {loadingAdd ? 'Adding...' : (<><span>${finalPrice}</span><span className="divider"></span><span>Add to Cart</span></>)}
          </button>
        </div>
      </div>

      <div className="floating-basket" onClick={()=>setCartOpen(true)}><i className="bi bi-basket-fill"></i></div>
      <div className={`overlay ${cartOpen ? "active" : ""}`} onClick={()=>setCartOpen(false)}></div>

      <div className={`cart-panel ${cartOpen?"open":""}`}>
        <button className="close-btn" onClick={()=>setCartOpen(false)}>&larr;</button>
        {cartItems.length===0 && <p>Your cart is empty.</p>}
        {cartItems.map((item,i)=>(
          <div key={i} className="cart-product">
            <div className="remove-btn" onClick={()=>handleRemove(i)}>✖</div>
            <img src={item.productImage} alt="product"/>
            <div className="cart-product-details">
              <span>{item.patchCount} Patch ({item.frequency})</span>
              <div className="cart-qty-controls">
                <button onClick={()=>handleQtyChange(i,item.qty-1)}>-</button>
                <span>{item.qty}</span>
                <button onClick={()=>handleQtyChange(i,item.qty+1)}>+</button>
              </div>
            </div>
          </div>
        ))}

        {cartItems.length>0 && (
          <>
            <div className="cart-summary">
              <div><span>Subtotal:</span><span>${subtotal}</span></div>
              <div><span>Shipping:</span><span>${shippingCost.toFixed(2)}</span></div>
              <div><strong>Total:</strong><strong>${total}</strong></div>
            </div>

            {step==="checkout" && (
              <div className="card-form">
                <button className="pay-btn" onClick={()=>handlePay("Stripe")}>Pay with Stripe Express</button>
                <div style={{textAlign:"center", margin:"12px 0"}}>or pay with card</div>
                <input type="text" placeholder="Cardholder Name" value={card.holder} onChange={e=>setCard({...card,holder:e.target.value})}/>
                <input type="text" placeholder="Card Number" maxLength={16} value={card.number} onChange={e=>setCard({...card,number:e.target.value.replace(/[^0-9]/g,"")})}/>
                <div className="row">
                  <select value={card.month} onChange={e=>setCard({...card,month:e.target.value})}><option value="">MM</option>{[...Array(12).keys()].map(m=><option key={m+1} value={m+1}>{String(m+1).padStart(2,"0")}</option>)}</select>
                  <select value={card.year} onChange={e=>setCard({...card,year:e.target.value})}><option value="">YYYY</option>{[...Array(10).keys()].map(y=><option key={y} value={2025+y}>{2025+y}</option>)}</select>
                </div>
                <input type="text" placeholder="CVV" maxLength={4} value={card.cvv} onChange={e=>setCard({...card,cvv:e.target.value.replace(/[^0-9]/g,"")})}/>
                <button className="pay-btn" onClick={()=>handlePay("Card")}>Pay ${total}</button>
              </div>
            )}

            {step==="shipping" && (
              <div className="shipping-form">
                <input type="text" placeholder="Full Name" value={shipping.name} onChange={e=>setShipping({...shipping,name:e.target.value})}/>
                <input type="text" placeholder="Address" value={shipping.address} onChange={e=>setShipping({...shipping,address:e.target.value})}/>
                <input type="text" placeholder="City" value={shipping.city} onChange={e=>setShipping({...shipping,city:e.target.value})}/>
                <input type="text" placeholder="State" value={shipping.state} onChange={e=>setShipping({...shipping,state:e.target.value})}/>
                <input type="text" placeholder="Zip Code" value={shipping.zip} onChange={e=>setShipping({...shipping,zip:e.target.value})}/>
                <input type="text" placeholder="Country" value={shipping.country} onChange={e=>setShipping({...shipping,country:e.target.value})}/>
                <input type="text" placeholder="Phone" value={shipping.phone} onChange={e=>setShipping({...shipping,phone:e.target.value.replace(/[^0-9]/g,"")})}/>
                <input type="email" placeholder="Email" value={shipping.email} onChange={e=>setShipping({...shipping,email:e.target.value})}/>
                <button className="confirm-btn" onClick={handleShipping}>Confirm Shipping</button>
              </div>
            )}
          </>
        )}
      </div>

      {showPopup && <div className="popup">{showPopup}</div>}
    </>
  );
};

export default ProductPanel;
