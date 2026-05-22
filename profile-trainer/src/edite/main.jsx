import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import App from './App.jsx'
import EditHero from './EditHero.jsx'
import { BrowserRouter} from 'react-router-dom'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import EditBenefit from './EditBenefit.jsx'
import EditProgram from './EditProgram.jsx'
import EditTestimoni from './EditTestimoni.jsx'
import EditContact from './EditContact.jsx'
import EditAbout from './EditAbout.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/edit.html">
      <Routes>
        <Route path="/" element={<EditHero/>}/>
        <Route path="/edithero" element={<EditHero/>}/>
        <Route path="/editabout" element={<EditAbout/>}/>
        <Route path="/editbenefit" element={<EditBenefit/>}/>
        <Route path="/editprogram" element={<EditProgram/>}/>
        <Route path="/edittestimoni" element={<EditTestimoni/>}/>
        <Route path="/editcontact" element={<EditContact/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
