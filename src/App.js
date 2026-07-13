import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import AddTicket from './Components/AddTicket';
import DeleteTicket from './Components/DeleteTicket';
import SearchTicket from './Components/SearchTicket';

function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path ="/" element={ <AddTicket />} />
    <Route path ="/Delete" element={ <DeleteTicket />} />
    <Route path ="/Search" element={ <SearchTicket />} />
   </Routes>
   </BrowserRouter>
  );
}

export default App;
