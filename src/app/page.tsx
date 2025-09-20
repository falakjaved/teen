export default function HomePage() {
  return (
    <div className="container">
      <h1>Welcome to Our Simple Site</h1>
      <p>
        This is a demo website built with Next.js. Navigate through the menu to
        explore more pages.
      </p>
      <div style={{ marginTop: "20px" }}>
      <img src="/tee.jpg" alt="Home Image" width="600" height="400" />
        <img
          src="/your-image.jpg"
          alt="Demo"
          style={{ maxWidth: "100%", borderRadius: "6px" }}
        />
      </div>
    </div>
  );
}
