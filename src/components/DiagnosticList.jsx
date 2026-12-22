import React from 'react';

export default function DiagnosticList({ diagnosticList = [] }) {
  return (
    <section className="card diagnostic-card" aria-labelledby="diagnostic-list-heading">
      <h2 id="diagnostic-list-heading" className="card-title">
        Diagnostic List
      </h2>

      <div className="diagnostic-table-scroll">
        <div className="diagnostic-table-wrap" role="table" aria-label="Diagnostic List">
          <div className="diagnostic-thead" role="row">
            <span role="columnheader">Problem/Diagnosis</span>
            <span role="columnheader">Description</span>
            <span role="columnheader">Status</span>
          </div>

          <div className="diagnostic-tbody custom-scrollbar" role="rowgroup">
            {diagnosticList.length === 0 ? (
              <div className="diagnostic-row" role="row">
                <span role="cell">No diagnostic records available.</span>
              </div>
            ) : (
              diagnosticList.map((item, idx) => (
                <div className="diagnostic-row" role="row" key={`${item.name}-${idx}`}>
                  <span role="cell">{item.name}</span>
                  <span role="cell">{item.description}</span>
                  <span role="cell">{item.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
