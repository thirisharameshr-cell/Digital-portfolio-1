<!DOCTYPE html>

<html lang="en">

<head>

  <meta charset="UTF-8">

  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Photography Portfolio</title>

  <style>

    /* ---------- Global Styles ---------- */

    * {

      margin: 0;

      padding: 0;

      box-sizing: border-box;

      font-family: 'Poppins', sans-serif;

    }

    body {

      background: #111;

      color: #f5f5f5;

      line-height: 1.6;

    }

    a { color: #ff9800; text-decoration: none; }

    section { padding: 60px 20px; max-width: 1100px; margin: auto; }

    h1, h2 { text-align: center; margin-bottom: 20px; }

    /* ---------- Header ---------- */

    header {

      position: fixed;

      top: 0; left: 0; width: 100%;

      background: rgba(0,0,0,0.85);

      padding: 15px 30px;

      display: flex; justify-content: space-between; align-items: center;

      z-index: 1000;

    }

    header h2 { color: #ff9800; }

    nav ul {

      list-style: none; display: flex; gap: 20px;

    }

    nav a { color: #fff; font-weight: 500; }

    nav a:hover { color: #ff9800; }

    /* ---------- Hero Section ---------- */

    .hero {

      height: 100vh;

      background: url('https://picsum.photos/1600/900?grayscale') center/cover no-repeat;

      display: flex; justify-content: center; align-items: center;

      flex-direction: column; text-align: center;

    }

    .hero h1 { font-size: 3rem; color: #ff9800; }

    .hero p { font-size: 1.2rem; margin: 10px 0; }

    .btn {

      padding: 10px 20px;

      border: none;

      border-radius: 25px;

      background: #ff9800;

      color: #000;

      cursor: pointer;

      margin-top: 15px;

      font-weight: bold;

    }

    .btn:hover { background: #e68900; }

    /* ---------- About Section ---------- */

    .about { text-align: center; }

    .about img {

      width: 150px; border-radius: 50%; margin: 20px 0;

    }

    /* ---------- Skills Section ---------- */

    .skills ul {

      display: grid;

      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));

      gap: 15px; list-style: none; text-align: center;

    }

    .skills li {

      padding: 20px;

      background: #222; border-radius: 12px;

    }

    /* ---------- Projects Section ---------- */

    .projects {

      display: grid;

      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

      gap: 20px;

    }

    .project-card {

      background: #222; border-radius: 12px; overflow: hidden;

      transition: transform 0.3s;

    }

    .project-card img { width: 100%; display: block; }

    .project-card:hover { transform: scale(1.05); }

    .project-card h3 { padding: 10px; color: #ff9800; }

    /* ---------- Contact Section ---------- */

    form {

      display: flex; flex-direction: column;

      max-width: 500px; margin: auto;

    }

    form input, form textarea {

      padding: 10px; margin: 10px 0;

      border-radius: 8px; border: none;

    }

    /* ---------- Footer ---------- */

    footer {

      text-align: center; padding: 20px;

      background: #000; color: #999;

    }

  </style>

</head>

<body>

  <!-- Header -->

  <header>

    <h2>My Portfolio</h2>

    <nav>

      <ul>

        <li><a href="#hero">Home</a></li>

        <li><a href="#about">About</a></li>

        <li><a href="#skills">Skills</a></li>

        <li><a href="#projects">Projects</a></li>

        <li><a href="#contact">Contact</a></li>

      </ul>

    </nav>

  </header>

  <!-- Hero Section -->

  <section class="hero" id="hero">

    <h1>Hi, I'm a Photographer</h1>

    <p>Capturing moments through my lens</p>

    <button class="btn" onclick="scrollToSection('projects')">See My Work</button>

  </section>

  <!-- About Section -->

  <section id="about" class="about">

    <h2>About Me</h2>

    <img src="https://picsum.photos/200" alt="Profile">

    <p>I’m a passionate photographer who loves telling stories through pictures. From portraits to landscapes, I capture emotions and create memories that last forever.</p>

  </section>

  <!-- Skills Section -->

  <section id="skills" class="skills">

    <h2>Skills & Tools</h2>

    <ul>

      <li>Adobe Photoshop</li>

      <li>Lightroom</li>

      <li>Portrait Photography</li>

      <li>Landscape Photography</li>

      <li>Photo Editing</li>

      <li>Drone Photography</li>

    </ul>

  </section>

  <!-- Projects Section -->

  <section id="projects">

    <h2>Featured Projects</h2>

    <div class="projects">

      <div class="project-card">

        <img src="https://picsum.photos/400/250" alt="Project 1">

        <h3>Wedding Moments</h3>

      </div>

      <div class="project-card">

        <img src="https://picsum.photos/401/250" alt="Project 2">

        <h3>Nature Beauty</h3>

      </div>

      <div class="project-card">

        <img src="https://picsum.photos/402/250" alt="Project 3">

        <h3>Street Photography</h3>

      </div>

    </div>

  </section>

  <!-- Contact Section -->

  <section id="contact">

    <h2>Contact Me</h2>

    <form onsubmit="sendMessage(event)">

      <input type="text" id="name" placeholder="Your Name" required>

      <input type="email" id="email" placeholder="Your Email" required>

      <textarea id="message" rows="5" placeholder="Your Message" required></textarea>

      <button type="submit" class="btn">Send</button>

    </form>

  </section>

  <!-- Footer -->

  <footer>

    <p>© 2025 My Photography Portfolio | All rights reserved.</p>

  </footer>

  <!-- JavaScript -->

  <script>

    // Scroll to section function

    function scrollToSection(id) {

      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

    }

    // Fake send message function

    function sendMessage(event) {

      event.preventDefault();

      const name = document.getElementById('name').value;

      alert("Thank you " + name + "! Your message has been sent.");

      document.querySelector('form').reset();

    }

  </script>

</body>

</html>