class MobileNav extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: white;
          box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
          z-index: 1000;
        }
        nav {
          display: flex;
          justify-content: space-around;
          padding: 0.75rem 0;
        }
        a {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-decoration: none;
          color: #6b7280;
          font-size: 0.75rem;
        }
        a.active {
          color: #6366f1;
        }
        i {
          margin-bottom: 0.25rem;
        }
      </style>
      <nav>
        <a href="/" class="active">
          <i data-feather="home"></i>
          <span>Home</span>
        </a>
        <a href="#">
          <i data-feather="search"></i>
          <span>Browse</span>
        </a>
        <a href="#">
          <i data-feather="plus-circle"></i>
          <span>Add</span>
        </a>
        <a href="#">
          <i data-feather="heart"></i>
          <span>Favorites</span>
        </a>
        <a href="#">
          <i data-feather="user"></i>
          <span>Profile</span>
        </a>
      </nav>
    `;
  }
}
customElements.define('mobile-nav', MobileNav);