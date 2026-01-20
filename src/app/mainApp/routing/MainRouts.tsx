import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "../App";
import ShowRouting from "./showRouting";
import HomePage from "./homePage..tsx";
import BooksAndPodcastRouting from "./BooksAndPodcastRouting.tsx";
import ForKids from "./forChildren.tsx";
import CollectionRouting from "./collectionRouting.tsx";
import YourPlus from "./yourPlus.tsx";
import SearchRouting from "./search/searchRouting.tsx";


export default function MainRouts() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />}>
        <Route index element={<HomePage />} />
        <Route path="/ShowRouting" element={<ShowRouting />} />
        <Route path="/BooksAndPodcastRouting" element={<BooksAndPodcastRouting />} />
        <Route path="/ForKids" element={<ForKids />} />
        <Route path="/CollectionRouting" element={<CollectionRouting />} />
        <Route path="/YourPlus" element={<YourPlus />} />
        <Route path="/SearchRouting" element={<SearchRouting />} />
        </Route>
      </Routes>
    </Router>
  ); 
}