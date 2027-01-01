// Components
import { useEffect , useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router';

import { MatrixDo, MatrixSchedule, MatrixDelegate, MatrixEliminate } from './components/MatrixSection.jsx'

// CSS
import './App.css'


// ---------- ROUTES ----------
function NotFound() {
    return (
        <div>
            <h1>Error 404</h1>
            <p>Can't seem to find that page, let's get back <a href="/Home">Home</a> instead</p>
        </div>
    );
}

function Home() {

    const initTodos = [
        {
            id:0, type:0, label:'sampleA'
        },
        {
            id:0, type:1, label:'sampleA'
        },
        {
            id:0, type:2, label:'sampleA'
        },
        {
            id:1, type:0, label:'sampleB'
        },
    ];
    const [count, setCount] = useState(0);
    const [isOpen, setIsOpen] = useState(0);

    // UseEffect triggers either on every render(if no dependency array passed `[isOpen]`),
    // on every variable change in dep array, or only first render when dep array is empty.
    useEffect(() => {
        setCount(count+1);

        return () => {
            console.log('Cleaning up...');
        };
      }, [isOpen]);

    return (
        <div>
            <section id="center">
                <div>
                    <h1>TODO App</h1>
                    <p>
                      A personal project practicing React by building an Eisenhower Matrix
                    </p>
                </div>
            </section>
            <section id="matrix-container">
                {/* TODO: Plug Database pull of each table into each Matrix section */}
                <MatrixDo sectionList={initTodos}/>
                <MatrixSchedule sectionList={initTodos}/>
                <MatrixDelegate sectionList={initTodos}/>
                <MatrixEliminate sectionList={initTodos}/>
            </section>
            <button onClick={() => setIsOpen(!isOpen)}>
              Count {count}
            </button>
        </div>
    );
}

// ---------- MAIN ENTRY ----------
// Props and how to parametrize: https://www.robinwieruch.de/react-pass-props-to-component/
function App()
{
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/Home" element={<Home/>} />
            <Route path="/*" element={<NotFound/>} />
        </Routes>
    </BrowserRouter>
    );
}

export default App
