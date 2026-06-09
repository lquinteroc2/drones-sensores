import { BarChart3, BellRing, Camera, CloudSun, Droplets, MapPinned, ShieldCheck, Sprout } from "lucide-react";

export const brand = {
  name: "FloraSentinel",
  tagline: "Monitoreo inteligente para floricultura de exportacion",
  description:
    "Integramos drones, sensores ambientales y tableros digitales para que las empresas floricultoras detecten novedades temprano y tomen decisiones con datos confiables."
};

export const metrics = [
  { value: "3", label: "modulos integrados" },
  { value: "24/7", label: "lectura ambiental" },
  { value: "Piloto", label: "sin backend inicial" },
  { value: "Sabana", label: "enfoque Bogota" }
];

export const modules = [
  {
    title: "Inspeccion con drones",
    description: "Captura evidencia visual de bloques, cubiertas, drenajes y perimetros en recorridos planificados.",
    Icon: Camera
  },
  {
    title: "Sensores ambientales",
    description: "Mide temperatura, humedad relativa, humedad de sustrato, pH y conductividad electrica.",
    Icon: CloudSun
  },
  {
    title: "Alertas y trazabilidad",
    description: "Centraliza reportes, historicos, fotografias tecnicas y alertas tempranas para el equipo operativo.",
    Icon: BellRing
  }
];

export const benefits = [
  {
    title: "Menos recorridos repetitivos",
    body: "El equipo de campo prioriza novedades criticas y reduce inspecciones manuales sin evidencia consolidada.",
    Icon: MapPinned
  },
  {
    title: "Respuesta temprana",
    body: "Las desviaciones ambientales o visuales se convierten en alertas accionables antes de afectar calidad.",
    Icon: ShieldCheck
  },
  {
    title: "Uso eficiente de recursos",
    body: "Los indicadores ayudan a ajustar riego, nutricion, mantenimiento y seguimiento fitosanitario.",
    Icon: Droplets
  },
  {
    title: "Escalable a otros cultivos",
    body: "El piloto esta pensado para flores, pero la arquitectura aplica a cultivos tecnificados y agroindustrias.",
    Icon: Sprout
  }
];

export const pilotSteps = [
  "Diagnostico de necesidades y variables criticas por finca.",
  "Vuelo de reconocimiento y seleccion de puntos de sensorica.",
  "Tablero MVP con alertas, evidencias, mapa de bloques y reportes.",
  "Medicion de impacto operativo durante cuatro semanas."
];

export const dashboardSignals = [
  { label: "Temperatura", value: "18.6 C", status: "estable" },
  { label: "Humedad relativa", value: "72%", status: "optima" },
  { label: "pH sustrato", value: "6.1", status: "vigilar" },
  { label: "Bloques revisados", value: "14/16", status: "avance" }
];

export const featureFlags = {
  storesLeadsLocally: true,
  requiresBackend: false
};

export const dashboardIcon = BarChart3;
