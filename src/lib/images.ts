// Bundled demo photography. Stored content refers to these by a stable "asset:<key>"
// reference so saved data keeps working when file names change between builds.
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import contact from "@/assets/contact.jpg";
import catAutomotive from "@/assets/cat-automotive.jpg";
import catEngine from "@/assets/cat-engine.jpg";
import catIndustrial from "@/assets/cat-industrial.jpg";
import catHydraulic from "@/assets/cat-hydraulic.jpg";
import catGear from "@/assets/cat-gear.jpg";
import catGrease from "@/assets/cat-grease.jpg";
import catFuel from "@/assets/cat-fuel.jpg";
import catOther from "@/assets/cat-other.jpg";
import indAutomotive from "@/assets/ind-automotive.jpg";
import indManufacturing from "@/assets/ind-manufacturing.jpg";
import indHeavy from "@/assets/ind-heavy.jpg";
import indEngineering from "@/assets/ind-engineering.jpg";
import indTransport from "@/assets/ind-transport.jpg";
import indOperations from "@/assets/ind-operations.jpg";
import galDrums from "@/assets/gal-drums.jpg";
import galStorage from "@/assets/gal-storage.jpg";
import galForklift from "@/assets/gal-forklift.jpg";
import galDock from "@/assets/gal-dock.jpg";
import galPails from "@/assets/gal-pails.jpg";
import galPipeline from "@/assets/gal-pipeline.jpg";
import galMachinery from "@/assets/gal-machinery.jpg";

export const bundledImages: Record<string, string> = {
  hero,
  about,
  contact,
  "cat-automotive": catAutomotive,
  "cat-engine": catEngine,
  "cat-industrial": catIndustrial,
  "cat-hydraulic": catHydraulic,
  "cat-gear": catGear,
  "cat-grease": catGrease,
  "cat-fuel": catFuel,
  "cat-other": catOther,
  "ind-automotive": indAutomotive,
  "ind-manufacturing": indManufacturing,
  "ind-heavy": indHeavy,
  "ind-engineering": indEngineering,
  "ind-transport": indTransport,
  "ind-operations": indOperations,
  "gal-drums": galDrums,
  "gal-storage": galStorage,
  "gal-forklift": galForklift,
  "gal-dock": galDock,
  "gal-pails": galPails,
  "gal-pipeline": galPipeline,
  "gal-machinery": galMachinery,
};

export const FALLBACK_IMAGE = galDrums;

/** Turns a stored image value (asset reference, uploaded photo or web address) into a usable address. */
export function resolveImage(value: string | undefined | null): string {
  if (!value) return FALLBACK_IMAGE;
  if (value.startsWith("asset:")) return bundledImages[value.slice(6)] ?? FALLBACK_IMAGE;
  return value;
}

export const bundledImageOptions = Object.keys(bundledImages).map((key) => ({
  value: `asset:${key}`,
  label: key.replace(/^(cat|ind|gal)-/, "").replace(/-/g, " "),
}));
