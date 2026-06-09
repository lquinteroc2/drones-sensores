"use client";

import { useMemo, useState } from "react";
import { Activity, Gauge, Radar } from "lucide-react";
import { calculatePilotCoverage } from "@/lib/pilot";

export function PilotEstimator() {
  const [blocks, setBlocks] = useState(12);
  const [sensorsPerBlock, setSensorsPerBlock] = useState(2);
  const [flightsPerWeek, setFlightsPerWeek] = useState(3);

  const coverage = useMemo(
    () => calculatePilotCoverage({ blocks, sensorsPerBlock, flightsPerWeek }),
    [blocks, sensorsPerBlock, flightsPerWeek]
  );

  return (
    <aside className="estimator" aria-label="Simulador de piloto">
      <div className="panel-title">
        <Gauge size={20} aria-hidden="true" />
        <span>Estimador del piloto</span>
      </div>

      <label>
        Bloques productivos
        <input type="range" min="4" max="32" value={blocks} onChange={(event) => setBlocks(Number(event.target.value))} />
        <strong>{blocks}</strong>
      </label>

      <label>
        Sensores por bloque
        <input
          type="range"
          min="1"
          max="5"
          value={sensorsPerBlock}
          onChange={(event) => setSensorsPerBlock(Number(event.target.value))}
        />
        <strong>{sensorsPerBlock}</strong>
      </label>

      <label>
        Vuelos por semana
        <input
          type="range"
          min="1"
          max="7"
          value={flightsPerWeek}
          onChange={(event) => setFlightsPerWeek(Number(event.target.value))}
        />
        <strong>{flightsPerWeek}</strong>
      </label>

      <div className="estimator-results">
        <div>
          <Radar size={20} aria-hidden="true" />
          <span>Sensores sugeridos</span>
          <strong>{coverage.totalSensors}</strong>
        </div>
        <div>
          <Activity size={20} aria-hidden="true" />
          <span>Observaciones semanales</span>
          <strong>{coverage.weeklyObservations}</strong>
        </div>
        <div className="score">
          <span>Preparacion del piloto</span>
          <strong>{coverage.readinessScore}%</strong>
        </div>
      </div>
    </aside>
  );
}
