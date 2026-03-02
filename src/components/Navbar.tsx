import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { supabase } from '../supabaseClient';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { user, loading } = useAuth();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Error logging out:', error.message);
  };

  return (
    <nav>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/mistresses">Mistresses</Link></li>
        <li><Link to="/training">Training</Link></li>
        <li><Link to="/admin">Admin</Link></li>
        
        {!loading && (
          <>
            {user ? (
              <>
                <li><Link to="/profile">Profile</Link></li>
                <li><button onClick={handleLogout} className="logout-button">Logout</button></li>
              </>
            ) : (
              <>
                <li><Link to="/signup">Sign Up</Link></li>
                <li><Link to="/login">Login</Link></li>
              </>
            )}
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
