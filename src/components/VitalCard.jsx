import React from 'react';
import { ArrowDownIcon, ArrowUpIcon } from './Icons';

export default function VitalCard({ variant, Icon, label, value, status }) {
  const normalized = (status || '').toLowerCase();
  const isHigher = normalized.includes('higher');
  const isLower = normalized.includes('lower');

  return (
    <div className={`vital-card is-${variant}`}>
      <div className="vital-icon-circle">
        <Icon />
      </div>
      <div className="vital-label">{label}</div>
      <div className="vital-value">{value}</div>
      <div className="vital-status">
        {isHigher && <ArrowUpIcon />}
        {isLower && <ArrowDownIcon />}
        <span>{status || 'Normal'}</span>
      </div>
    </div>
  );
}
