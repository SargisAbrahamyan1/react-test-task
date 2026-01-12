import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import logoIcon from './Logo.svg';

const Header = ({ searchTerm, setSearchTerm }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const lastScrollY = useRef(0);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 0) setIsSticky(true);
      else setIsSticky(false);

      if (currentScrollY > 200) {
        if (currentScrollY > lastScrollY.current) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`header ${isSticky ? 'sticky' : ''} ${!isVisible ? 'hidden' : ''}`}>
        <div className="container header-content">

          {isSearchOpen ? (
            <div className="header-search-container">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Type to search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="header-search-input"
              />
              <div className="search-close-btn" onClick={() => {
                setIsSearchOpen(false);
                setSearchTerm('');
              }}>✕</div>
            </div>
          ) : (
            <>
              <div className="burger-icon" onClick={() => setIsMobileMenuOpen(true)}>
                ☰
              </div>

              <a href='#' className="logo">
                <img src={logoIcon} alt="Logotype" />
              </a>

              <nav className="desktop-menu">
                <ul>
                  <li className="menu-item">
                    Demos
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square" />
                    </svg>

                  </li>
                  <li className="menu-item">
                    Post
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square" />
                    </svg>

                    <div className="submenu">
                      <a href="#header">
                        Post Header
                        <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0.833344 7.2L4.16668 4L0.833344 0.800001" stroke="black" strokeLinecap="square" />
                        </svg>

                      </a>
                      <a href="#layout">
                        Post Layout
                        <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0.833344 7.2L4.16668 4L0.833344 0.800001" stroke="black" strokeLinecap="square" />
                        </svg>

                      </a>
                      <a href="#share">
                        Share Buttons
                        <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0.833344 7.2L4.16668 4L0.833344 0.800001" stroke="black" strokeLinecap="square" />
                        </svg>

                      </a>
                    </div>
                  </li>
                  <li className="menu-item">
                    Features
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square" />
                    </svg>

                  </li>
                  <li className="menu-item">
                    Categories
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square" />
                    </svg>

                  </li>
                  <li className="menu-item">
                    Shop
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square" />
                    </svg>

                  </li>
                  <li className="menu-item">Buy Now</li>
                </ul>
              </nav>

              <div className="search-icon-placeholder" onClick={() => setIsSearchOpen(true)}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.8841 13.2957L12.2584 12.9642C12.0855 12.769 11.7917 12.7395 11.5834 12.8963L11.8841 13.2957ZM13.2957 11.8841L12.8963 11.5834C12.7395 11.7917 12.769 12.0855 12.9642 12.2584L13.2957 11.8841ZM13.3404 11.9262L12.9869 12.2798V12.2798L13.3404 11.9262ZM17.2071 15.7929L17.5607 15.4393V15.4393L17.2071 15.7929ZM17.2071 17.2071L17.5607 17.5607L17.5607 17.5607L17.2071 17.2071ZM15.7929 17.2071L15.4393 17.5607H15.4393L15.7929 17.2071ZM11.9262 13.3404L12.2798 12.9869V12.9869L11.9262 13.3404ZM7.61111 13.2222C10.71 13.2222 13.2222 10.71 13.2222 7.61111H12.2222C12.2222 10.1578 10.1578 12.2222 7.61111 12.2222V13.2222ZM2 7.61111C2 10.71 4.51218 13.2222 7.61111 13.2222V12.2222C5.06447 12.2222 3 10.1578 3 7.61111H2ZM7.61111 2C4.51218 2 2 4.51218 2 7.61111H3C3 5.06447 5.06447 3 7.61111 3V2ZM13.2222 7.61111C13.2222 4.51218 10.71 2 7.61111 2V3C10.1578 3 12.2222 5.06447 12.2222 7.61111H13.2222ZM7.61111 15.2222C9.32702 15.2222 10.9116 14.6538 12.1849 13.6952L11.5834 12.8963C10.4775 13.7289 9.10264 14.2222 7.61111 14.2222V15.2222ZM0 7.61111C0 11.8146 3.40761 15.2222 7.61111 15.2222V14.2222C3.9599 14.2222 1 11.2623 1 7.61111H0ZM7.61111 0C3.40761 0 0 3.40761 0 7.61111H1C1 3.9599 3.9599 1 7.61111 1V0ZM15.2222 7.61111C15.2222 3.40761 11.8146 0 7.61111 0V1C11.2623 1 14.2222 3.9599 14.2222 7.61111H15.2222ZM13.6952 12.1849C14.6538 10.9116 15.2222 9.32702 15.2222 7.61111H14.2222C14.2222 9.10264 13.7289 10.4775 12.8963 11.5834L13.6952 12.1849ZM12.9642 12.2584C12.9719 12.2653 12.9795 12.2724 12.9869 12.2798L13.694 11.5727C13.6722 11.5509 13.65 11.53 13.6273 11.5099L12.9642 12.2584ZM12.9869 12.2798L16.8536 16.1464L17.5607 15.4393L13.694 11.5727L12.9869 12.2798ZM16.8536 16.1464C17.0488 16.3417 17.0488 16.6583 16.8536 16.8536L17.5607 17.5607C18.1464 16.9749 18.1464 16.0251 17.5607 15.4393L16.8536 16.1464ZM16.8536 16.8536C16.6583 17.0488 16.3417 17.0488 16.1464 16.8536L15.4393 17.5607C16.0251 18.1464 16.9749 18.1464 17.5607 17.5607L16.8536 16.8536ZM16.1464 16.8536L12.2798 12.9869L11.5727 13.694L15.4393 17.5607L16.1464 16.8536ZM12.2798 12.9869C12.2724 12.9795 12.2653 12.9719 12.2584 12.9642L11.5099 13.6273C11.53 13.65 11.5509 13.6722 11.5727 13.694L12.2798 12.9869Z" fill="black" />
                </svg>
              </div>
            </>
          )}
        </div>
      </header>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-header">
          <a href='#' className="logo">
            <img src={logoIcon} alt="Logotype" />
          </a>
          <div className="close-btn" style={{ fontSize: '24px', cursor: 'pointer' }} onClick={() => setIsMobileMenuOpen(false)}>✕</div>
        </div>
        <nav>
          <ul>
            <li><a href="#demos">Demos</a></li>
            <li><a href="#post">Post</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#shop">Shop</a></li>
            <li><a href="#buy">Buy Now</a></li>
          </ul>
        </nav>
      </div>
      {isMobileMenuOpen && <div className="overlay" onClick={() => setIsMobileMenuOpen(false)}></div>}
    </>
  );
};

const PostCard = ({ post, onClick }) => {
  return (
    <div className="post-card" onClick={() => onClick(post)}>
      <div className="image-container">
        <img
          src={post.img}
          srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
          alt={post.title}
          className="post-image"
        />
      </div>
      <div className="post-content">
        <span className="post-tag">{post.tags}</span>
        <h3 className="post-title">{post.title}</h3>
        <div className="post-meta">
          <span className="author">{post.autor}</span>
          <span className="separator">•</span>
          <span className="date">{post.date}</span>
          <span className="separator">•</span>
          <span className="views">{post.views} Views</span>
        </div>
        <p className="post-desc">{post.text}</p>
      </div>
    </div>
  );
};

const Popup = ({ post, onClose }) => {
  if (!post) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <span className="post-tag">{post.tags}</span>
        <h2 style={{ fontSize: '32px', margin: '15px 0' }}>{post.title}</h2>
        <img src={post.img} alt={post.title} style={{ width: '100%', borderRadius: '4px', marginBottom: '20px' }} />
        <p style={{ lineHeight: '1.8', fontSize: '18px' }}>{post.text}</p>
      </div>
    </div>
  );
};

function App() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://cloud.codesupply.co/endpoint/react/data.json')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  const filteredPosts = posts.filter(post => {
    const text = searchTerm.toLowerCase();
    return (
      post.title.toLowerCase().includes(text) ||
      post.text.toLowerCase().includes(text)
    );
  });

  return (
    <div className="App">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="container main-content">

        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading posts...</p>
        ) : (
          <div className="posts-grid">
            {filteredPosts.map((post, index) => (
              <PostCard key={index} post={post} onClick={setSelectedPost} />
            ))}
          </div>
        )}
      </main>

      {selectedPost && <Popup post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </div>
  );
}

export default App;