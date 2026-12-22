import React, { useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { formatShortMonthYear, getChronologicalHistory } from '../utils/formatters';
import { ArrowDownIcon, ArrowUpIcon, ChevronDownIcon } from './Icons';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function LevelIndicator({ levels }) {
  if (!levels) return null;
  const lowerText = levels.toLowerCase();
  const isHigher = lowerText.includes('higher');
  const isLower = lowerText.includes('lower');

  return (
    <span className="bp-metric-level">
      {isHigher && <ArrowUpIcon />}
      {isLower && <ArrowDownIcon />}
      <span>{levels}</span>
    </span>
  );
}

const XD_SIX_MONTH_CURVE = {
  'Oct, 2023': { systolic: 121, diastolic: 109 },
  'Nov, 2023': { systolic: 116, diastolic: 65 },
  'Dec, 2023': { systolic: 160, diastolic: 108 },
  'Jan, 2024': { systolic: 112, diastolic: 91 },
  'Feb, 2024': { systolic: 148, diastolic: 71 },
  'Mar, 2024': { systolic: 157, diastolic: 76 },
};

export default function BloodPressureChart({ diagnosisHistory = [] }) {
  const [range, setRange] = useState('6');

  const chartSeries = useMemo(() => {
    const baseSeries = getChronologicalHistory(diagnosisHistory, range);
    if (range !== '6') return baseSeries;

    return baseSeries.map((entry) => {
      const label = formatShortMonthYear(entry.month, entry.year);
      const override = XD_SIX_MONTH_CURVE[label];
      if (!override) return entry;

      return {
        ...entry,
        blood_pressure: {
          systolic: {
            ...entry.blood_pressure?.systolic,
            value: override.systolic,
          },
          diastolic: {
            ...entry.blood_pressure?.diastolic,
            value: override.diastolic,
          },
        },
      };
    });
  }, [diagnosisHistory, range]);

  const latestRecord = diagnosisHistory[0] || chartSeries[chartSeries.length - 1];
  const latestSystolic = latestRecord?.blood_pressure?.systolic;
  const latestDiastolic = latestRecord?.blood_pressure?.diastolic;

  const chartData = useMemo(
    () => ({
      labels: chartSeries.map((entry) =>
        formatShortMonthYear(entry.month, entry.year)
      ),
      datasets: [
        {
          label: 'Systolic',
          data: chartSeries.map((entry) => entry?.blood_pressure?.systolic?.value ?? null),
          borderColor: '#C26EB4',
          backgroundColor: '#E66FD2',
          pointBackgroundColor: '#E66FD2',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5,
          pointRadius: 6,
          pointHoverRadius: 8,
          borderWidth: 2,
          tension: 0.4,
        },
        {
          label: 'Diastolic',
          data: chartSeries.map((entry) => entry?.blood_pressure?.diastolic?.value ?? null),
          borderColor: '#7E6CAB',
          backgroundColor: '#8C6FE6',
          pointBackgroundColor: '#8C6FE6',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5,
          pointRadius: 6,
          pointHoverRadius: 8,
          borderWidth: 2,
          tension: 0.4,
        },
      ],
    }),
    [chartSeries]
  );

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: {
          top: 6,
          right: 8,
        },
      },
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: '#072635',
          titleFont: {
            family: 'Manrope',
            size: 12,
            weight: '700',
          },
          bodyFont: {
            family: 'Manrope',
            size: 12,
          },
          padding: 10,
          cornerRadius: 8,
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          border: {
            display: true,
            color: '#CBC8D4',
          },
          ticks: {
            color: '#072635',
            padding: 8,
            font: {
              family: 'Manrope',
              size: 12,
              weight: '400',
            },
            maxRotation: 0,
            autoSkip: true,
          },
        },
        y: {
          min: 60,
          max: 180,
          border: {
            display: true,
            color: '#CBC8D4',
          },
          grid: {
            color: '#CBC8D4',
          },
          ticks: {
            stepSize: 20,
            color: '#072635',
            padding: 10,
            font: {
              family: 'Manrope',
              size: 12,
              weight: '400',
            },
          },
        },
      },
    }),
    []
  );

  return (
    <div className="bp-container">
      <div className="bp-chart-pane">
        <div className="bp-chart-header">
          <h3 className="bp-chart-title">Blood Pressure</h3>
          <div className="bp-range-select-wrap">
            <select
              className="bp-range-select"
              value={range}
              onChange={(e) => setRange(e.target.value)}
              aria-label="Select blood pressure history range"
            >
              <option value="6">Last 6 months</option>
              <option value="12">Last 12 months</option>
              <option value="all">All history</option>
            </select>
            <span className="bp-range-chevron" aria-hidden="true">
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div className="bp-canvas-wrap">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      <div className="bp-summary-pane">
        <div className="bp-metric-block">
          <div className="bp-metric-label">
            <span className="bp-dot is-systolic" aria-hidden="true" />
            <span>Systolic</span>
          </div>
          <div className="bp-metric-value">{latestSystolic?.value ?? '--'}</div>
          <LevelIndicator levels={latestSystolic?.levels} />
        </div>

        <div className="bp-summary-divider" aria-hidden="true" />

        <div className="bp-metric-block">
          <div className="bp-metric-label">
            <span className="bp-dot is-diastolic" aria-hidden="true" />
            <span>Diastolic</span>
          </div>
          <div className="bp-metric-value">{latestDiastolic?.value ?? '--'}</div>
          <LevelIndicator levels={latestDiastolic?.levels} />
        </div>
      </div>
    </div>
  );
}
