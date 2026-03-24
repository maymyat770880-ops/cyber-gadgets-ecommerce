import React, { useState, useContext } from 'react'; // React import မှန်အောင် ပြင်ထားတယ်
import axios from 'axios'; // axios ကို lowercase နဲ့ ရေးရပါတယ်
import { useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';

function Checkout() {
    // Input state variables
    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    
    // Context ကနေ data နဲ့ function တွေကို ယူတယ်
    const { cartItems, clearCart } = useContext(CartContext);
    const navigate = useNavigate();

    // ခြင်းတောင်းထဲက ပစ္စည်းစုစုပေါင်းဈေးနှုန်းကို တွက်ချက်ခြင်း
    // cartItems က array မဟုတ်ရင် error တက်မှာစိုးလို့ fallback [] ထည့်ထားတယ်
    const items = cartItems || [];
    const totalPrice = items.reduce((acc, item) => acc + (Number(item.price) || 0), 0);

    const handleOrder = async (e) => {
        e.preventDefault(); // Form reload မဖြစ်အောင် တားတာပါ

        // ခြင်းတောင်းထဲမှာ ပစ္စည်းရှိမရှိ အရင်စစ်မယ်
        if (items.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        try {
            // Backend API ဆီ data ပို့မယ်
            const response = await axios.post('http://localhost:5000/api/orders', {
                name: fullName,
                phone: phoneNumber,
                address: address,
                total: totalPrice 
            });

            if (response.status === 200 || response.status === 201) {
                alert('Order Placed Successfully!');
                clearCart(); // ခြင်းတောင်းကို ရှင်းမယ်
                navigate('/'); // Home ကို ပြန်သွားမယ်
            }
        } catch (err) {
            console.error("Error placing order:", err);
            alert('Something went wrong. Please check your backend connection.');
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Shipping Information 🚚</h2>
            <form className="card p-4 shadow-sm" onSubmit={handleOrder}>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Full Name</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Enter your full name" 
                        value={fullName} 
                        onChange={(e) => setFullName(e.target.value)} 
                        required 
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Phone Number</label>
                    <input 
                        type="tel" 
                        className="form-control" 
                        placeholder="09xxxxxxxxx" 
                        value={phoneNumber} 
                        onChange={(e) => setPhoneNumber(e.target.value)} 
                        required 
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label font-weight-bold">Shipping Address</label>
                    <textarea 
                        className="form-control" 
                        rows="3" 
                        placeholder="Enter your full address" 
                        value={address} 
                        onChange={(e) => setAddress(e.target.value)} 
                        required
                    ></textarea>
                </div>
                
                <div className="mt-2 mb-4">
                    <strong>Total Amount: ${totalPrice.toFixed(2)}</strong>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2">
                    Place Order
                </button>
            </form>
        </div>
    );
}

export default Checkout;