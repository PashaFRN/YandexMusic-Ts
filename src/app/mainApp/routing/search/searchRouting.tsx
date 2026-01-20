export default function SearchRouting() {
    return (
      <div>
        <div className="searchContainer">
        <input type="search" placeholder="Трек,Альбом,испольнитель" />
        </div>
        <div className="searchButtons">
            <button>Популярное</button>
            <button>История</button>
        </div>
        <div className="recomendations">
            <h2>Подборки музыки</h2>
            <span></span>
        </div>
        <div className="musicList">
            <ol className="musicCategories">
                <li> <img src="/images/recomendationsImages/Zimnyaya.png" alt="" /><a href="">Зимняя</a></li>
                <li><img src="/images/recomendationsImages/nastroenye.png" alt="" /><a href="">Настроения</a></li>
                <li><img src="/images/recomendationsImages/zanyatie.png" alt="" /><a href="">Занятия</a></li>
                <li><img src="/images/recomendationsImages/genres.png" alt="" /><a href="">Жанры</a></li>
                <li><img src="/images/recomendationsImages/epohi.png" alt="" /><a href="">Эпохи</a></li> 
            </ol>
        </div>
        <div className="recomendations">
            <h2>Редакция х Алгоритмы</h2>
            <p>Плейлисты для любого настроения</p>
            <span></span>
        </div>
        <div>
            <ol className="editorialPicks">
                <li><img src="/images/recomendationsImages/wasAndGoing.png" alt="" /> <a href="">Было и прошло</a></li>
                <li><img src="/images/recomendationsImages/lifeIsBuitiful.png" alt="" /> <a href="">Живем красиво</a></li>
                <li><img src="/images/recomendationsImages/sandwich.png" alt="" /> <a href="">Между нами</a></li>
                <li><img src="/images/recomendationsImages/healthHead.png" alt="" /> <a href="">На свежую голову</a></li>
                <li><img src="/images/recomendationsImages/cityNight.png" alt="" /> <a href="">Город засыпает</a></li>
                <li><img src="/images/recomendationsImages/positiveVibes.png" alt="" /> <a href="">Заряд позитива</a></li>
                <li><img src="/images/recomendationsImages/focus.png" alt="" /> <a href="">В фокусе</a></li>
            </ol>
        </div>
        <div className="newMusicContainer">
            <h2>Больше новой музыки</h2>
            <span></span>
        </div>
        <div>
            <ol className="moreNewMusic">
                <li><img src="/images/moreNewMusicImages/newMonth.png" alt="" /> <a href="">Громкие новинки месяца</a></li>
                <li><img src="/images/moreNewMusicImages/behindCamera.png" alt="" /> <a href="">За кадром</a></li>
                <li><img src="/images/moreNewMusicImages/trendoScope.png" alt="" /> <a href="">Трендоскоп</a></li>
                <li><img src="/images/moreNewMusicImages/newRap.png" alt="" /> <a href="">Громские новиник:реп</a></li>
                <li><img src="/images/moreNewMusicImages/worldsHits.png" alt="" /> <a href="">Мировые новинки</a></li>
                <li><img src="/images/moreNewMusicImages/superLonch.png" alt="" /> <a href="">Суперлонч</a></li>
                <li><img src="/images/moreNewMusicImages/onPulse.png" alt="" /> <a href="">На пульсе:реп</a></li>
            </ol>
        </div>
      </div>
    );
  }