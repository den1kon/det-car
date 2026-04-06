import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import CarSizeSelector from "../sections/services/BundlesCarSizeSelector";
import ServiceCard from "../sections/services/ServiceCard";
import {
  ServiceSize,
  servicesData,
  ServicePackages,
} from "../sections/services/types";
import { getDeLuxeLikeExtraServices } from "../sections/services/deluxeLikeExtras";
import { useTranslation } from "react-i18next";

interface LocationState {
  packageKey: string;
  selectedSize: ServiceSize;
}

const ServiceDetailPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const state = location.state as LocationState | null;

  if (!state) {
    return <div>No package selected. Please go back and choose a package.</div>;
  }

  const [selectedSize, setSelectedSize] = useState<ServiceSize>(
    state.selectedSize,
  );
  const [currentLang, setCurrentLang] = useState(i18n.language);

  useEffect(() => {
    const handleLanguageChanged = (lng: string) => {
      setCurrentLang(lng);
    };
    i18n.on("languageChanged", handleLanguageChanged);
    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, [i18n]);

  // Recalculate base price using current language via servicesData
  const basePrice = servicesData[selectedSize][state.packageKey].price;

  // Recompute package details from ServicePackages using the packageKey.
  // Ensure ServicePackages in types.ts have a "key" property.
  const packageDetails = ServicePackages.find(
    (pkg) => pkg.key === state.packageKey,
  );

  // If needed, build extraServices here (e.g., using t to retranslate)
  // For demonstration, here's a re-calculation for extraServices:
  const extraServices = (() => {
    switch (state.packageKey) {
      case "classicOne":
        return [
          {
            id: "leather",
            name: t("servicesSection.additionalServices.leather"),
            price: 50,
          },
        ];
      case "classicTwo":
        return [
          {
            id: "ceramicSpray",
            name: t("servicesSection.additionalServices.ceramicSpray"),
            price: 50,
          },
        ];
      case "Luxe":
        return [
          {
            id: "leather",
            name: t("servicesSection.additionalServices.leather"),
            price: 50,
          },
          {
            id: "ceramicSpray",
            name: t("servicesSection.additionalServices.ceramicSpray"),
            price: 50,
          },
        ];
      case "DeLuxe":
      case "premium":
        return getDeLuxeLikeExtraServices(t, selectedSize);
      default:
        return [];
    }
  })();

  const handleSizeSelect = (size: ServiceSize) => {
    setSelectedSize(size);
  };

  return (
    <div className="min-h-screen flex items-center justify-center mb-10">
      <div className="mt-20 w-full flex flex-col items-center justify-center gap-8 px-4 mx-auto max-w-4xl">
        <CarSizeSelector
          selectedSize={selectedSize}
          onSizeSelect={handleSizeSelect}
        />

        {/* Pass updated package details into ServiceCard */}
        <ServiceCard
          key={`${currentLang}-${selectedSize}`}
          packageKey={state.packageKey}
          title={packageDetails ? packageDetails.title : ""}
          services={packageDetails ? packageDetails.services : []}
          price={basePrice}
          extraServices={extraServices}
          selectedSize={selectedSize}
        />
      </div>
    </div>
  );
};

export default ServiceDetailPage;
