const Navbar = () => {
  return (
    <nav className="sticky z-50 backdrop-blur-lg">
      <section>
        <img src="./favicon.svg" alt="favicon" />
        React+Tailwind
      </section>

      <section>
        <a href="#">Features</a>
        <a href="#">Workflow</a>
        <a href="#">Pricing</a>
        <a href="#">Testimonials</a>
      </section>

      <section>
        <button>Sign In</button>
        <button>Create an account</button>
      </section>
    </nav>
  );
};

export default Navbar;
