"use client";

import { Icon } from "@iconify/react";
import Button from "../ui/Button";

interface Props {
  show: boolean;
  onToggle: () => void;
}

const OpenedEye = () => <Icon icon="el:eye-open" />;
const ClosedEye = () => <Icon icon="el:eye-close" />;

const PasswordToggle = ({ show, onToggle }: Props) => {
  return (
    <Button
      variant="icon"
      type="button"
      onClick={onToggle}
      aria-label={show ? "Hide password" : "Show password"}
    >
      {show ? <ClosedEye /> : <OpenedEye />}
    </Button>
  );
};

export default PasswordToggle;
