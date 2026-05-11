import react from 'react';
import '../App.css'
function Home () {
    return (
    <div className='App'>
    <section id="header">
        <div>
          <img
            width="149"
            height="16"
            src="https://techcrunch.com/wp-content/uploads/2024/09/tc-lockup.svg"
            className="wp-block-techcrunch-site-header__logo-small__img"
            alt=""
          />
        </div>

        <div>
          <ul className="navlist">
            <li><a href="" className="underline">Latest</a></li>
            <li><a href="" className="underline">Startups</a></li>
            <li><a href="" className="underline">Venture</a></li>
            <li><a href="" className="underline">Apple</a></li>
            <li><a href="" className="underline">Security</a></li>
            <li><a href="" className="underline">AI</a></li>
            <li><a href="" className="underline">Apps</a></li>
            <li><hr className="vertical-line" /></li>
            <li><a href="" className="underline">Events</a></li>
            <li><a href="" className="underline">Podcasts</a></li>
            <li><a href="" className="underline">NewsLetters</a></li>
          </ul>
        </div>

        <div className="mobile">
          <i className="fa-solid fa-magnifying-glass"></i>
          <i id="bar" className="fas fa-bars"></i>
        </div>
      </section>

      <section id="logo" className="section-p1">
        <img
          width="502"
          height="53"
          src="https://techcrunch.com/wp-content/uploads/2024/10/desktop-logo.svg"
          alt="logo"
          className="flexlogo"
        />
      </section>

      <section id="main-start" className="section-p1">
        <div id="hero">
          <p>SECURITY</p>
          <h2>
            Coinbase says customer's personal information stolen in data breach
          </h2>
          <h5>Zack Whittaker - 6 hours ago</h5>
        </div>

        <div className="column-blog">
          <div className="sub-blog">
            <p>STARTUPS</p>
            <h4>Acorns acquires family wealth and digital memory platform EarlyBird</h4>
            <h5>Aisha Malik - 5 hours ago</h5>
          </div>

          <div className="sub-blog2">
            <p>GADGETS</p>
            <h4>Trump tells Apple's CEO to stop iPhone expansion in India</h4>
            <h5>Ivan Mehta - 6 hours ago</h5>
          </div>
        </div>

        <div className="list-show">
          <h3>Top Headlines</h3>
          <ul className="list-show-column">
            <li><a href="#">Trump tells Apple CEO to stop expansion in India</a></li>
            <li><a href="#">South Korea delays Google map data decision</a></li>
            <li><a href="#">Billionaire founder replaced as CEO</a></li>
            <li><a href="#">Bain invests in Indian startup Pronto</a></li>
            <li><a href="#">Sprinter Health raises $55M</a></li>
          </ul>
        </div>
      </section>

      <section id="news-sessions">
        <div className="latest-news">
          <div className="heading-btn-combo">
            <h1>Latest News</h1>
            <a href="">
              See More <i className="fas fa-arrow-right tilted-arrow"></i>
            </a>
          </div>

          <div className="latest-div">
            <img src="/Assets/pexels-apps.jpg" alt="" />
            <div>
              <p>AI</p>
              <a href="#">xAI blames Grok issue on unauthorized modification</a>
              <h5>Kyle Wiggers - 8 hours ago</h5>
            </div>
          </div>

          <div className="pro"></div>

          <div className="latest-div">
            <img src="/Assets/pexels-grok-3.jpg" alt="" />
            <div>
              <p>AI</p>
              <a href="#">xAI investigation into Grok behavior</a>
              <h5>Kyle Wiggers - 8 hours ago</h5>
            </div>
          </div>
        </div>

        <div className="big-sessions">
          <div className="sessions">
            <img
              src="https://techcrunch.com/wp-content/uploads/2025/05/techcrunch-sessions-ai-small-logo.jpg"
              width="99"
              alt="Event Logo"
            />
            <h5>June 5, 2025 - Berkeley, California</h5>
            <p>
              Experts from OpenAI, Anthropic, Cohere share insights in this AI event.
            </p>
            <a href="">Register Now</a>
          </div>

          <div className="list-news">
            <div className="list-news-sub">
              <div>
                <h3>Most</h3>
                <h3>Popular</h3>
              </div>
            </div>

            <ul id="only-list">
              <li>Europe AI crossroads discussion</li>
              <li>OpenAI Abu Dhabi data center</li>
              <li>Google I/O updates</li>
              <li>Google Street View travel trend</li>
              <li>Silicon Valley influence in Washington</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="storyline">
        <div className="heading-btn-pro">
          <h1>Storylines</h1>
          <a href="">
            See More <span className="light-arrow">→</span>
          </a>
        </div>

        <h3>Catch up on trending topics</h3>

        <div className="trending-topics">
          <div className="sub-blog small-div">
            <p>STARTUPS</p>
            <h4>EarlyBird acquisition by Acorns</h4>
            <h5>Aisha Malik</h5>
          </div>

          <div className="sub-blog2 small-div"></div>
          <div className="sub-blog2 small-div"></div>
        </div>
      </section>

      <section id="upcoming-events">
        <h1 className="h1gre">Upcoming Events</h1>

        <div className="due-sessions">
          <div className="sub-session-container">
            <div>
              <h3>TC Sessions: AI</h3>
              <p>Berkeley, CA - June 25 2025</p>
            </div>
            <div>
              <a className="btn-color">Register</a>
              <a className="btn-white">Book Exhibit</a>
            </div>
          </div>
        </div>
      </section>

      
      <section id="news-letters">
        <h1 className="h1gre">NewsLetters</h1>
        <h3>Subscribe for tech news</h3>

        <div className="newsletter-cards">
          <div className="card">
            <h2>TechCrunch Daily</h2>
            <p>Get daily updates</p>
            <a className="btn-round">
              <i className="fas fa-plus"></i>
            </a>
          </div>
        </div>
      </section>
    </div>
    )
}

export default Home;