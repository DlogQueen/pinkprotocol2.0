import { Outlet } from "react-router-dom";
import Header from './components/Header';
import Footer from './components/Footer';
import { useCacheBuster } from './useCacheBuster';
import './App.css';

function App() {
  const cacheKey = useCacheBuster();

  const appStyle = {
    backgroundImage: `url('https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=hypnotic%20dark%20nebula%20with%20streams%20of%20glowing%20pink%20data%2C%20digital%20sanctuary%2C%20sophisticated%2C%20elegant&image_size=landscape_16_9&t=${cacheKey}')`,
  };

  return (
    <div className="App" style={appStyle}>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
