const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const TARGET_PATIENT_NAME = 'Jessica Taylor';

/**
 * Generates an HTTP Basic Authorization header value dynamically at runtime.
 * Credentials are never stored as a hardcoded Base64 string.
 */
function buildBasicAuthHeader(username, password) {
  const rawCredentials = `${username}:${password}`;
  const encodedCredentials = btoa(rawCredentials);
  return `Basic ${encodedCredentials}`;
}

/**
 * Fetches all patient records from the Coalition Technologies API
 * and extracts Jessica Taylor's clinical profile.
 *
 * @param {AbortSignal} [signal]
 * @returns {Promise<{ jessicaTaylor: object, patients: Array<object> }>}
 */
export async function fetchPatientDashboardData(signal) {
  const username = import.meta.env.VITE_API_USERNAME || 'coalition';
  const password = import.meta.env.VITE_API_PASSWORD || 'skills-test';

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      Authorization: buildBasicAuthHeader(username, password),
      Accept: 'application/json',
    },
    signal,
  });

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.error_message) {
        errorMessage = errorBody.error_message;
      }
    } catch {
      // Ignore JSON parsing failure on non-JSON error bodies
    }
    throw new Error(errorMessage);
  }

  const patients = await response.json();

  if (!Array.isArray(patients)) {
    throw new Error('Unexpected API response format: expected an array of patients.');
  }

  const jessicaTaylor = patients.find(
    (patient) => patient?.name?.toLowerCase() === TARGET_PATIENT_NAME.toLowerCase()
  );

  if (!jessicaTaylor) {
    throw new Error('Patient record for Jessica Taylor was not found.');
  }

  return {
    jessicaTaylor,
    patients,
  };
}
