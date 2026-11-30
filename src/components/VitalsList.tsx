import { useMemo, type ReactNode } from 'react';
import { formatDateTime } from '../lib/format.ts';
import { sortVisitsDesc, vitalStatuses, type VitalStatus } from '../lib/vitals.ts';
import type { Visit } from '../types.ts';

interface VitalValueProps {
  status: VitalStatus;
  children: ReactNode;
}

function VitalValue({ status, children }: VitalValueProps) {
  if (!status) return <>{children}</>;
  return (
    <span className={`vital vital-${status}`}>
      {children}
      <span className="vital-tag">{status === 'high' ? 'High' : 'Low'}</span>
    </span>
  );
}

interface VitalsListProps {
  visits: Visit[];
}

export default function VitalsList({ visits }: VitalsListProps) {
  const sortedVisits = useMemo(() => sortVisitsDesc(visits), [visits]);

  return (
    <section className="card">
      <h2>
        Visit history <span className="count">{visits.length}</span>
      </h2>
      {sortedVisits.length === 0 ? (
        <p className="muted">No visits recorded yet. Use the form to add the first one.</p>
      ) : (
        <div className="table-scroll">
          <table className="vitals-table">
            <thead>
              <tr>
                <th scope="col">Visit date</th>
                <th scope="col">Heart rate</th>
                <th scope="col">Blood pressure</th>
                <th scope="col">Temperature</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {sortedVisits.map((visit) => {
                const statuses = vitalStatuses(visit);
                return (
                  <tr key={visit.visitId}>
                    <td>
                      <time dateTime={visit.timestamp}>{formatDateTime(visit.timestamp)}</time>
                    </td>
                    <td>
                      <VitalValue status={statuses.heartRate}>{visit.heartRate} bpm</VitalValue>
                    </td>
                    <td>
                      <VitalValue status={statuses.bloodPressure}>
                        {visit.bloodPressure.systolic}/{visit.bloodPressure.diastolic} mmHg
                      </VitalValue>
                    </td>
                    <td>
                      <VitalValue status={statuses.temperature}>
                        {visit.temperature.toFixed(1)} °C
                      </VitalValue>
                    </td>
                    <td className="notes">{visit.notes ?? <span className="muted">None</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
