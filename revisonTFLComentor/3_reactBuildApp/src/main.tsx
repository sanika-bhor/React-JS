import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// createRoot() creates a React root inside a DOM element.
//  !: "I am confident this element is not null."
createRoot(document.getElementById('root')!).render(
  <StrictMode>     {/* It helps identify potential problems in your application.*/}
    <App />        {/*renders the App component.*/}
  </StrictMode>,
)
// .render() displays your React application.
{/* <StrictMode> enables additional development checks. */}