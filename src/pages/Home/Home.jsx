import { Link } from 'react-router-dom'
import './Home.css'
import Slider from '../../components/Layout/slider';
import ProductsSlider from '../../components/Layout/Products-slider';

function Home() {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <Slider />
    </div>
  )
}

export default Home;
