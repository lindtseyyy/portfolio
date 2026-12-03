import "./App.css";
import About from "./components/main/About";
import DataStreamBackground from "./components/DataStreamBackground";
import Profile from "./components/main/Profile";

function App() {
  return (
    <>
      <DataStreamBackground />
      <header id="top" className="masthead">
        <p className="masthead-descriptor">Full Stack Web Developer | AI &amp; Machine Learning</p>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-20">
        <Profile />
        <About />
      </main>
      <footer className="border-t border-neutral-800/80 bg-neutral-950 text-sm text-neutral-400">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Rhem Giou Salvador</p>
          <a
            className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white"
            href="#top"
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
