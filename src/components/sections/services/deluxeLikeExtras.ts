import type { TFunction } from "i18next";
import type { ServiceSize } from "./types";

/** Additional services for DeLuxe / Premium (no leather; spray + ceramics, radio pick one). */
export function getDeLuxeLikeExtraServices(
  t: TFunction,
  size: ServiceSize,
): { id: string; name: string; price: number }[] {
  if (size === "mittel") {
    return [
      {
        id: "ceramicSpray",
        name: t("servicesSection.additionalServices.ceramicSpray"),
        price: 75,
      },
      {
        id: "ceramics",
        name: t("servicesSection.additionalServices.ceramics"),
        price: 200,
      },
    ];
  }
  if (size === "gross") {
    return [
      {
        id: "ceramicSpray",
        name: t("servicesSection.additionalServices.ceramicSpray"),
        price: 100,
      },
      {
        id: "ceramics",
        name: t("servicesSection.additionalServices.ceramics"),
        price: 300,
      },
    ];
  }
  return [
    {
      id: "ceramicSpray",
      name: t("servicesSection.additionalServices.ceramicSpray"),
      price: 50,
    },
    {
      id: "ceramics",
      name: t("servicesSection.additionalServices.ceramics"),
      price: 100,
    },
  ];
}
