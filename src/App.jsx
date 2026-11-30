import "./App.css";
import About from "./components/main/About";
import Profile from "./components/main/Profile";

function App() {
  return (
    <>
      <header className="masthead">
        <p className="masthead-descriptor">Full Stack Web Developer | AI Model Training</p>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-20">
        <Profile />
        <About />
      </main>
    </>
  );
}

export default App;
