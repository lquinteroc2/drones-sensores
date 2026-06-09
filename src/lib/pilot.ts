export type PilotPlan = {
  blocks: number;
  sensorsPerBlock: number;
  flightsPerWeek: number;
};

export function calculatePilotCoverage(plan: PilotPlan) {
  const totalSensors = plan.blocks * plan.sensorsPerBlock;
  const weeklyObservations = plan.blocks * plan.flightsPerWeek;
  const readinessScore = Math.min(100, Math.round(45 + plan.blocks * 1.8 + totalSensors * 1.4 + plan.flightsPerWeek * 5));

  return {
    totalSensors,
    weeklyObservations,
    readinessScore
  };
}

export function formatWhatsAppMessage(name: string, company: string, blocks: number) {
  const safeName = name.trim() || "Hola";
  const safeCompany = company.trim() || "mi empresa floricultora";

  return `${safeName}, quiero evaluar un piloto de FloraSentinel para ${safeCompany} con ${blocks} bloques productivos.`;
}
