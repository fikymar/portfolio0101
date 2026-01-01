import "./App.css";
import Layout from "./Layout";
import About from "./sections/About";
import Portfolio from "./sections/Portfolio";

function App() {
  return (
    <>
      <Layout>
        <About />
        <Portfolio />
        {/* <Certificates /> */}
      </Layout>
    </>
  );
}

export default App;
