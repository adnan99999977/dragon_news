import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './routes/Route'
import Container from './Container/Container'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Container>
    <RouterProvider router={router} />
   </Container>
  </StrictMode>,
)
