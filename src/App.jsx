import './App.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom'
import React, {useEffect, useState} from 'react';
import { ToastContainer } from "react-toastify";
import { Signup, Login, Logout, Leads, Homepage } from "./pages"
import ChatBot from './components/ChatBot';
import ChatSession from './pages/ChatSession';
import ChatComponent from './components/ChatComponent';
import ChatBotV2 from './components/ChatBotV2';
import { BasicTable } from './components/BasicTable';
import './components/table.css'
import { SortingTable } from './components/SortingTable';
import { FilteringTable } from './components/FilteringTable';
import { ColumnFilter } from './components/ColumnFilter';

// const queryClient = new QueryClient(); 

        const queryClient = new QueryClient({
          defaultOptions: {
            queries: {
              staleTime: Infinity,
            },
          },
        });
function App() {
 
   const [token, setToken] = useState(false);
   if(token) {
    sessionStorage.setItem('token', JSON.stringify(token));
   }

   useEffect(() => {
    if(sessionStorage.getItem('token')) {
      let data = JSON.parse(sessionStorage.getItem('token'))
      setToken(data);
    }
   }, [])

  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Router>
          <div>
            <ToastContainer />
            {/* <ChatBot /> */}
            {/* <ChatComponent /> */}
            <ChatBotV2 />
            
            <h2>Supabase Auth with React Query</h2>

            <nav>
              <ul className='flex'>
                <li>
                  <Link to='/signup'>SignUp</Link>
                </li>
                <li>
                  <Link to='/'>Login</Link>
                </li>
                <li>
                  <Link to='/leads'>Leads</Link>
                </li>
                <li>
                  <Link to='/tables'>Tables</Link>
                </li>
                <li>
                  <Link to='/chatSession'>Chat Session</Link>
                </li>
                <li>
                  <Link to='/homepage'>Home</Link>
                </li>
              </ul>
            </nav>
            {/* <SortingTable /> */}
            <FilteringTable />
            {/* <ColumnFilter /> */}
            <Routes>
              <Route path='/signup' element={<Signup />} />
              <Route path='/' element={<Login setToken = {setToken} />} />
              <Route path='/homepage'element={token ? <Homepage /> : <Navigate to="/" replace />}/>
              <Route path='/logout' element={<Logout />} />
              {/* <Route path='/tables' element={<BasicTable />} /> */}
              <Route path='/leads' element={<Leads />} />
              <Route path='/chatSession' element={<ChatSession />} />
            </Routes>
          </div>
        </Router>
      </QueryClientProvider>
    </div>
  )
}

export default App
