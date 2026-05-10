import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Login from './components/Login';
import BookTicket from './pages/BookTicket';
import UserDashboard from './components/UserDashboard';
import DriverDashboard from './components/DriverDashboard';
import AdminDashboard from './components/AdminDashboard';
import ManageBuses from './pages/ManageBuses';

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/book-ticket" component={BookTicket} />
        <Route path="/user-dashboard" component={UserDashboard} />
        <Route path="/driver-dashboard" component={DriverDashboard} />
        <Route path="/admin-dashboard" component={AdminDashboard} />
        <Route path="/manage-buses" component={ManageBuses} />

        {/* Catch-all route to avoid silent broken paths in browser debugging */}
        <Route render={() => <div>404 - Page Not Found</div>} />
      </Switch>
    </Router>
  );
}

export default App;