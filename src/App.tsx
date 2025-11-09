import data from './data/etsy.json'
import Listing from './components/Listing/Listing';
import './main.css'

function App() {
  return (
    <>
      <Listing items={ data } />
    </>
  )
}

export default App
