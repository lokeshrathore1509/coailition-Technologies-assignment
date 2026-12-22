import React, { useState } from 'react';
import {
  TechCareLogo,
  OverviewIcon,
  PatientsIcon,
  ScheduleIcon,
  MessageIcon,
  TransactionsIcon,
  SettingsIcon,
  MoreVerticalIcon,
} from './Icons';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', Icon: OverviewIcon },
  { id: 'patients', label: 'Patients', Icon: PatientsIcon },
  { id: 'schedule', label: 'Schedule', Icon: ScheduleIcon },
  { id: 'message', label: 'Message', Icon: MessageIcon },
  { id: 'transactions', label: 'Transactions', Icon: TransactionsIcon },
];

export default function TopNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="top-navbar">
      <a href="#top" className="navbar-brand" aria-label="Tech.Care Home">
        <TechCareLogo />
        <span className="navbar-brand-text">Tech.Care</span>
      </a>

      <button
        type="button"
        className="navbar-mobile-toggle"
        aria-expanded={mobileMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMobileMenuOpen((prev) => !prev)}
      >
        {mobileMenuOpen ? 'Close Menu' : 'Menu'}
      </button>

      <nav id="primary-navigation" aria-label="Primary Navigation" className={`navbar-nav ${mobileMenuOpen ? '' : 'is-collapsed'}`}>
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = id === 'patients';
          return (
            <button
              key={id}
              type="button"
              className={`nav-item-btn ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="navbar-actions">
        <div className="doctor-profile">
          <div className="doctor-avatar" aria-hidden="true">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="22" cy="22" r="22" fill="#E3EDF2" />
              <circle cx="22" cy="17" r="7" fill="#072635" opacity="0.82" />
              <path
                d="M10 38C10 31.3726 15.3726 26 22 26C28.6274 26 34 31.3726 34 38"
                fill="#072635"
                opacity="0.82"
              />
            </svg>
          </div>
          <div className="doctor-meta">
            <span className="doctor-name">Dr. Jose Simmons</span>
            <span className="doctor-role">General Practitioner</span>
          </div>
        </div>

        <span className="navbar-divider" aria-hidden="true" />

        <button type="button" className="icon-btn" aria-label="Settings">
          <SettingsIcon />
        </button>
        <button type="button" className="icon-btn" aria-label="More options">
          <MoreVerticalIcon />
        </button>
      </div>
    </header>
  );
}
