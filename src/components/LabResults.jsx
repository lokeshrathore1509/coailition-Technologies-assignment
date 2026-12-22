import React, { useState } from 'react';
import { DownloadIcon } from './Icons';

export default function LabResults({ labResults = [], patientName = 'Jessica Taylor' }) {
  const defaultActive = labResults.findIndex(
    (item) => item.toLowerCase() === 'ct scans'
  );
  const [activeIndex, setActiveIndex] = useState(defaultActive >= 0 ? defaultActive : 0);

  const handleDownload = (testName) => {
    const content = [
      `Patient: ${patientName}`,
      `Lab Report: ${testName}`,
      `Source: Tech.Care Clinical Portal`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${patientName.toLowerCase().replace(/\s+/g, '-')}-${testName
      .toLowerCase()
      .replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="card labs-card" aria-labelledby="lab-results-heading">
      <h2 id="lab-results-heading" className="card-title">
        Lab Results
      </h2>

      <ul className="labs-list custom-scrollbar">
        {labResults.length === 0 ? (
          <li className="lab-row">No lab results available.</li>
        ) : (
          labResults.map((resultName, index) => (
            <li
              key={`${resultName}-${index}`}
              className={`lab-row ${activeIndex === index ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span>{resultName}</span>
              <button
                type="button"
                className="lab-download-btn"
                aria-label={`Download ${resultName}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(index);
                  handleDownload(resultName);
                }}
              >
                <DownloadIcon />
              </button>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
