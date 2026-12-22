import React, { useMemo, useState } from 'react';
import { MoreHorizontalIcon, SearchIcon } from './Icons';

export default function PatientsSidebar({ patients = [], activePatientName = 'Jessica Taylor' }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filteredPatients = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return patients;
    return patients.filter((patient) =>
      patient?.name?.toLowerCase().includes(trimmed)
    );
  }, [patients, query]);

  return (
    <aside className="card patients-card" aria-label="Patients Directory">
      <div className="patients-header">
        <h2 className="card-title">Patients</h2>
        <button
          type="button"
          className="icon-btn"
          aria-label="Search patients"
          aria-expanded={searchOpen}
          onClick={() => {
            setSearchOpen((prev) => !prev);
            if (searchOpen) setQuery('');
          }}
        >
          <SearchIcon />
        </button>
      </div>

      {searchOpen && (
        <div className="patients-search-box">
          <input
            type="search"
            className="patients-search-input"
            placeholder="Search patient name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter patient directory"
          />
        </div>
      )}

      <ul className="patients-list custom-scrollbar">
        {filteredPatients.length === 0 ? (
          <li className="patients-empty">No matching patients found.</li>
        ) : (
          filteredPatients.map((patient) => {
            const isSelected =
              patient.name?.toLowerCase() === activePatientName.toLowerCase();

            return (
              <li
                key={patient.name}
                className={`patient-row ${isSelected ? 'is-selected' : ''}`}
                aria-current={isSelected ? 'true' : undefined}
              >
                <div className="patient-row-left">
                  <img
                    className="patient-thumb"
                    src={patient.profile_picture}
                    alt={`${patient.name} avatar`}
                    loading="lazy"
                  />
                  <div className="patient-row-info">
                    <span className="patient-row-name">{patient.name}</span>
                    <span className="patient-row-sub">
                      {patient.gender}, {patient.age}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Options for ${patient.name}`}
                >
                  <MoreHorizontalIcon />
                </button>
              </li>
            );
          })
        )}
      </ul>
    </aside>
  );
}
