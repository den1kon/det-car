//// filepath: /home/neo/GitLair/detcar-web/src/components/sections/services/SizeSelector.tsx
import React from "react";
import smallCar from "./../../../assets/images/car-hatchback.svg";
import mediumCar from "./../../../assets/images/sedan.svg";
import bigCar from "./../../../assets/images/car-suv.svg";
import { ServiceSize } from "./types";
import { useTranslation } from "react-i18next";

interface SizeSelectorProps {
  onSizeSelect: (size: ServiceSize) => void;
  selectedSize?: ServiceSize;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({
  onSizeSelect,
  selectedSize,
}) => {
  const { t } = useTranslation();
  const sizes: { value: ServiceSize; iconSrc: string; label: string }[] = [
    {
      value: "klein",
      iconSrc: smallCar,
      label: t("servicesSection.carSizeSelector.small"),
    },
    {
      value: "mittel",
      iconSrc: mediumCar,
      label: t("servicesSection.carSizeSelector.medium"),
    },
    {
      value: "gross",
      iconSrc: bigCar,
      label: t("servicesSection.carSizeSelector.big"),
    },
  ];

  return (
    <div className="patterned-bg flex h-full w-full flex-col items-center justify-center gap-12 rounded-3xl border-2 border-myColor-gray p-12">
      <h2 className="text-center text-2xl font-medium text-myColor-white">
        {t("servicesSection.carSizeSelector.title")}
      </h2>
      <div className="flex items-center justify-center gap-4 md:gap-12">
        {sizes.map((size) => (
          <button
            key={size.value}
            onClick={() => onSizeSelect(size.value)}
            className={`flex flex-col items-center rounded-lg border-2 px-4 py-2 ${
              selectedSize === size.value
                ? "border-myColor-orange"
                : "border-myColor-gray"
            } hover:border-myColor-orange`}
          >
            <img src={size.iconSrc} alt={size.label} className="h-16 w-16" />
            <span className="mt-2 font-semibold text-myColor-lightGray">
              {size.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SizeSelector;
