import React from "react";
import smallCar from "./../../../assets/images/car-hatchback.svg";
import mediumCar from "./../../../assets/images/sedan.svg";
import bigCar from "./../../../assets/images/car-suv.svg";
import { ServiceSize } from "./types";

import { useTranslation } from "react-i18next";

interface CarSizeSelectorProps {
  selectedSize: ServiceSize;
  onSizeSelect: (size: ServiceSize) => void;
}

const CarSizeSelector: React.FC<CarSizeSelectorProps> = ({
  selectedSize,
  onSizeSelect,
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
    <div className="flex justify-center space-x-4">
      {sizes.map((size) => (
        <button
          key={size.value}
          onClick={() => onSizeSelect(size.value)}
          className={`flex flex-col items-center rounded-lg border-2 px-4 py-2 ${
            selectedSize === size.value
              ? "border-myColor-orange"
              : "border-myColor-gray"
          }`}
        >
          <img src={size.iconSrc} alt={size.label} className="h-12 w-12" />
          <span className="font-semibold text-myColor-lightGray">
            {size.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CarSizeSelector;
