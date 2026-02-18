import { Link } from "react-router-dom";
import Card from "../common/Card";
import Button from "../common/Button";
import {
  Stethoscope,
  Syringe,
  AlertTriangle,
  Scissors,
  Bath,
} from "lucide-react";

const ServiceCard = ({ service }) => {
  const iconMap = {
    consultation: Stethoscope,
    vaccination: Syringe,
    emergency: AlertTriangle,
    surgery: Scissors,
    grooming: Bath,
  };

  const colorMap = {
    blue: "bg-blue-100 text-blue-600",
    teal: "bg-teal-100 text-teal-600",
    red: "bg-red-100 text-red-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  };

  const Icon = iconMap[service.icon];
  const colorClass = colorMap[service.color] ?? "bg-primary-100 text-primary-600";

  return (
    <Card className="text-center">
      {/* Icon */}
      <div
        className={`w-20 h-20 mx-auto mb-4 rounded-full ${colorClass} flex items-center justify-center`}
      >
        {Icon && <Icon size={36} strokeWidth={2} />}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 mb-4">
        {service.description}
      </p>

      {/* Action */}
      <Link to="/agendar-cita">
        <Button variant="primary" fullWidth>
          Agendar
        </Button>
      </Link>
    </Card>
  );
};

export default ServiceCard;

