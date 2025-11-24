import Banner from "./components/Banner"
import MovieCardsList from "./components/MovieCardsList"
import Navbar from "./components/Navbar"
import {BrowserRouter,Route} from "react-router-dom"
import WatchList from "./components/WatchList"
import MovieRecommend from "./components/MovieRecommend"
import { FaroRoutes } from '@grafana/faro-react';

function App() {

  return (
    <BrowserRouter>
    <Navbar />
      <FaroRoutes>
        <Route path="/" element={<div className="space-y-10">
          <Banner />
          <MovieCardsList />
        </div>} />

        <Route path="/watchlist" element={<WatchList />} />
        <Route path="/recommend" element={<MovieRecommend />} />
        

      </FaroRoutes>
        
        
        
    </BrowserRouter>
  )
}

export default App
