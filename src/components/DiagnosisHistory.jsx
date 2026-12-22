import React from 'react';
import BloodPressureChart from './BloodPressureChart';
import VitalCard from './VitalCard';
import { HeartRateIcon, RespiratoryIcon, TemperatureIcon } from './Icons';

export default function DiagnosisHistory({ diagnosisHistory = [] }) {
  const latestVitals = diagnosisHistory[0] || {};
  const respiratory = latestVitals.respiratory_rate;
  const temperature = latestVitals.temperature;
  const heartRate = latestVitals.heart_rate;

  return (
    <section className="card diagnosis-card" aria-labelledby="diagnosis-history-heading">
      <h2 id="diagnosis-history-heading" className="card-title">
        Diagnosis History
      </h2>

      <BloodPressureChart diagnosisHistory={diagnosisHistory} />

      <div className="vitals-grid">
        <VitalCard
          variant="respiratory"
          Icon={RespiratoryIcon}
          label="Respiratory Rate"
          value={respiratory?.value !== undefined ? `${respiratory.value} bpm` : '--'}
          status={respiratory?.levels}
        />
        <VitalCard
          variant="temperature"
          Icon={TemperatureIcon}
          label="Temperature"
          value={temperature?.value !== undefined ? `${temperature.value}°F` : '--'}
          status={temperature?.levels}
        />
        <VitalCard
          variant="heart"
          Icon={HeartRateIcon}
          label="Heart Rate"
          value={heartRate?.value !== undefined ? `${heartRate.value} bpm` : '--'}
          status={heartRate?.levels}
        />
      </div>
    </section>
  );
}
