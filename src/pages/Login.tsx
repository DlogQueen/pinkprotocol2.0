import React, { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { supabase } from '../supabaseClient';
import './AuthForm.css';

type Inputs = {
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    setAuthError(null);

    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
      setAuthError(error.message);
    }
    // On success, the AuthProvider will automatically handle the redirect.
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-form-container">
        <h2>Return to Your Journey</h2>
        <p>Your Mistress awaits. Re-enter the sanctuary.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="form-group">
            <label>Registered Email</label>
            <input type="email" {...register("email", { required: "Your email is required to re-enter." })} />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" {...register("password", { required: "A password is required." })} />
            {errors.password && <span className="error-message">{errors.password.message}</span>}
          </div>
          
          {authError && <p className="error-message auth-feedback">{authError}</p>}

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Entering...' : 'Enter Sanctuary'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
