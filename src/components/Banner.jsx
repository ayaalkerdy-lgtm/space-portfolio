
import { useState, useEffect } from 'react';

export default function Banner() {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(150);

  const toRotate = ['Fullstack Web Developer', 'React.js Specialist', 'UI/UX Designer'];
  const period = 2000;

  useEffect(() => {
    const ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [text]);

  const tick = () => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];
    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(75);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(150);
    }
  };

  return (
    <section className="banner" id="home">
      <div className="container banner-grid">
        <div className="banner-text">
          <span className="tagline">Welcome to my Portfolio</span>
          <h1>
            Hi! I'm Aya <br />
            <span className="typing-text">{text}</span>
            <span className="cursor">|</span>
          </h1>
          <p>
            I build modern, responsive, and high-performance web applications using
            React.js, Redux, and clean UI/UX principles. Let’s turn ideas into reality.
          </p>
          <a href="#connect" className="banner-cta">
            Let’s Connect <span>➔</span>
          </a>
        </div>

        <div className="banner-img">
          <div className="astronaut-floating">🚀👨‍🚀</div>
        </div>
      </div>
    </section>
  );
}