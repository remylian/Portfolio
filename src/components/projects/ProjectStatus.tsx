import type { ProjectStatus as Status } from "../../data/projects";

type Props = {
  status: Status;
};

type StatusConfig = {
  label: string;
  textColor: string;
  dotColor: string;
};

/**
 * Maps project statuses to display labels and visual styling.
 */
const STATUS_CONFIG: Record<Status, StatusConfig> = {
  completed: {
    label: "Completed",
    textColor: "text-emerald-300",
    dotColor: "bg-emerald-400",
  },

  "in-progress": {
    label: "In development",
    textColor: "text-amber-300",
    dotColor: "bg-amber-400",
  },

  maintained: {
    label: "Maintained",
    textColor: "text-cyan-300",
    dotColor: "bg-cyan-400",
  },

  prototype: {
    label: "Prototype",
    textColor: "text-violet-300",
    dotColor: "bg-violet-400",
  },
};

/**
 * Displays a compact project development status.
 */
export default function ProjectStatus({ status }: Props) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 text-[10px] font-medium ${config.textColor}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${config.dotColor}`}
      />

      {config.label}
    </span>
  );
}
