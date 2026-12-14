import { useState, useEffect } from 'react';

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const res = await fetch('/api/profile');
        if (!res.ok) {
          throw new Error(`Failed to load profile (HTTP ${res.status})`);
        }
        const data = await res.json();
        if (active) {
          setProfile(data);
          if (data?.basics?.name) {
            document.title = `${data.basics.name} — Personal Website & Résumé`;
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load profile data from the Express server.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      active = false;
    };
  }, []);

  return { profile, loading, error };
}
