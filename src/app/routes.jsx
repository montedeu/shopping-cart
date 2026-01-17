import {
    Routes,
    Route,
} from 'react-router-dom';
import HomePage from '../pages/Home/HomePage.jsx';
import StorePage from '../pages/Store/StorePage.jsx';
import CartPage from '../pages/Cart/CartPage.jsx';

const RoutesConfig = () => {
    return (
        <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/store' element={<StorePage />} />
            <Route path='/cart' element={<CartPage />} />
        </Routes>
    )
}

export default RoutesConfig;