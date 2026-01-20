import Player from '../components/playerState/player';
import './App.scss';
import { Link, Outlet } from 'react-router-dom';

function App() {

  return (
    <>
      <div className='navBar'>
        <aside className='navBarAside'>
          <div>
            <a href="/"> <img src="" alt="home" /></a>
            <button className='navButtonActive'>
              Самые точные рекомендации
            </button>
          </div>
          <div>
            <ul>
              <li>
                <Link to="/SearchRouting">Поиск</Link>
              </li>
              <li>
                <Link to="/">Главная</Link>
              </li>
              <li>
                <Link to="/ShowRouting">Концерты</Link>
              </li>
              <li>
                <Link to="/BooksAndPodcastRouting">Книги и подкасты</Link>
              </li>
              <li>
                <Link to="/ForKids">Детям</Link>
              </li>
              <li>
                <Link to="/CollectionRouting">Коллекция</Link>
              </li>
              <li>
                <Link to="/YourPlus">Ваш Плюс</Link>
              </li>
            </ul>
          </div>
          <div>
            <button className='accountButton'>

            </button>
          </div>
          <div>
            <div className='accountName'>
              Паша К.
            </div>
            <a href="/">Плюс</a>
          </div>
        </aside>
        <div className='mainPage'>
          <Outlet />
        </div>
        <div className='playerContainer'>
          {Player()}
        </div>
      </div>
    </>
  )
}

export default App
