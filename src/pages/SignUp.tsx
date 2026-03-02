import React, { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { supabase } from '../supabaseClient';
import './AuthForm.css';

type Inputs = {
  username: string;
  email: string;
  mistressCode: string;
  ageVerification: boolean;
  password: string;
};

const SignUp: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    setAuthError(null);
    setAuthMessage(null);

    if (!data.ageVerification) {
      setAuthError('You must confirm you are 18 or older to proceed.');
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          username: data.username,
          mistress_code: data.mistressCode,
        }
      }
    });

    if (error) {
      setAuthError(error.message);
    } else {
      setAuthMessage('Success! Please check your email to confirm your sign-up.');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-form-container">
        <h2>Pledge Your Allegiance</h2>
        <p>To enter this sacred space, you must be 18 years or older. Create your profile to begin your transformation under our guidance.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="form-group">
            <label>Submissive Name</label>
            <input {...register("username", { required: "Your chosen name is required." })} />
            {errors.username && <span className="error-message">{errors.username.message}</span>}
          </div>
          <div className="form-group">
            <label>Private Email</label>
            <input type="email" {...register("email", { required: "A valid email is required for your journey." })} />
            {errors.email && <span className="error-message">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" {...register("password", { required: "A password is required." })} />
            {errors.password && <span className="error-message">{errors.password.message}</span>}
          </div>
          <div className="form-group">
            <label>Mistress Invitation Code (If provided)</label>
            <input {...register("mistressCode")} />
          </div>
          <div className="form-group checkbox-group">
            <input type="checkbox" {...register("ageVerification", { required: "You must confirm you are 18 or older to proceed." })} />
            <label className="checkbox-label">I solemnly swear I am 18 years of age or older and ready to embrace the journey.</label>
            {errors.ageVerification && <span className="error-message">{errors.ageVerification.message}</span>}
          </div>

          {authError && <p className="error-message auth-feedback">{authError}</p>}
          {authMessage && <p className="success-message auth-feedback">{authMessage}</p>}

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit and Begin'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
