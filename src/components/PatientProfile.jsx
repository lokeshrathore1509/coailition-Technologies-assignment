import React, { useState } from 'react';
import { formatDateOfBirth } from '../utils/formatters';
import {
  CalendarIcon,
  FemaleIcon,
  InsuranceIcon,
  PhoneIcon,
} from './Icons';

export default function PatientProfile({ patient }) {
  const [showAllInfo, setShowAllInfo] = useState(false);

  if (!patient) return null;

  const latestVisit = patient.diagnosis_history?.[0];

  const profileRows = [
    {
      label: 'Date Of Birth',
      value: formatDateOfBirth(patient.date_of_birth),
      Icon: CalendarIcon,
    },
    {
      label: 'Gender',
      value: patient.gender,
      Icon: FemaleIcon,
    },
    {
      label: 'Contact Info.',
      value: patient.phone_number,
      Icon: PhoneIcon,
    },
    {
      label: 'Emergency Contacts',
      value: patient.emergency_contact,
      Icon: PhoneIcon,
    },
    {
      label: 'Insurance Provider',
      value: patient.insurance_type,
      Icon: InsuranceIcon,
    },
  ];

  return (
    <section className="card profile-card" aria-label={`${patient.name} Profile`}>
      <img
        className="profile-avatar"
        src={patient.profile_picture}
        alt={patient.name}
      />
      <h2 className="profile-name">{patient.name}</h2>

      <ul className="profile-details-list">
        {profileRows.map(({ label, value, Icon }) => (
          <li className="profile-detail-item" key={label}>
            <div className="profile-detail-icon" aria-hidden="true">
              <Icon />
            </div>
            <div className="profile-detail-text">
              <span className="profile-detail-label">{label}</span>
              <span className="profile-detail-value">{value || 'N/A'}</span>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="profile-cta-btn"
        aria-expanded={showAllInfo}
        onClick={() => setShowAllInfo((prev) => !prev)}
      >
        {showAllInfo ? 'Hide Additional Info' : 'Show All Information'}
      </button>

      {showAllInfo && (
        <div className="profile-extra-box">
          <div>
            <strong>Age:</strong> {patient.age} years
          </div>
          {latestVisit && (
            <div>
              <strong>Latest Record:</strong> {latestVisit.month} {latestVisit.year}
            </div>
          )}
          <div>
            <strong>History Entries:</strong> {patient.diagnosis_history?.length ?? 0} months
          </div>
          <div>
            <strong>Diagnoses:</strong> {patient.diagnostic_list?.length ?? 0} active/recorded
          </div>
          <div>
            <strong>Lab Results:</strong> {patient.lab_results?.length ?? 0} reports
          </div>
        </div>
      )}
    </section>
  );
}
