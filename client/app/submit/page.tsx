'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitRequest } from '../../lib/api';
import Link from 'next/link';
import styles from './submit.module.css';

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setServerError('');
    try {
      await submitRequest(data);
      setSubmitted(true);
      reset();
    } catch (err: any) {
      setServerError(err.message || 'Something went wrong. Try again.');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <Link href="/" className={styles.back}>← Back</Link>
          <h1 className={styles.title}>Submit a Request</h1>
          <p className={styles.sub}>We'll classify and prioritize it automatically.</p>
        </div>

        {submitted ? (
          <div className={styles.success}>
            <div className={styles.successIcon}>✓</div>
            <h2>Request received!</h2>
            <p>Our AI is processing your request. You can track it on the dashboard.</p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'center' }}>
              <button className={styles.btnSecondary} onClick={() => setSubmitted(false)}>
                Submit another
              </button>
              <Link href="/dashboard" className={styles.btnPrimary}>
                View Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
            <div className={styles.field}>
              <label className={styles.label}>Name</label>
              <input
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                placeholder="John Doe"
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && <span className={styles.error}>{errors.name.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                type="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                placeholder="john@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
              />
              {errors.email && <span className={styles.error}>{errors.email.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Message</label>
              <textarea
                rows={5}
                className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                placeholder="Describe your issue or request in detail..."
                {...register('message', {
                  required: 'Message is required',
                  minLength: { value: 10, message: 'Message must be at least 10 characters' },
                })}
              />
              {errors.message && <span className={styles.error}>{errors.message.message}</span>}
            </div>

            {serverError && (
              <div className={styles.serverError}>{serverError}</div>
            )}

            <button type="submit" disabled={isSubmitting} className={styles.submit}>
              {isSubmitting ? (
                <>
                  <span className={styles.spinner} />
                  Submitting...
                </>
              ) : (
                'Submit Request'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
