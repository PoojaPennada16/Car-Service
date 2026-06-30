"use client";

import { User, Users, Wrench } from "lucide-react";

const roles = [
  {
    id: "OWNER",
    title: "Owner",
    description: "Access owner dashboard",
    icon: User,
  },
  {
    id: "MANAGER",
    title: "Manager",
    description: "Manage daily operations",
    icon: Users,
  },
  {
    id: "TECHNICIAN",
    title: "Technician",
    description: "View assigned jobs",
    icon: Wrench,
  },
];

export default function RoleSelectionView({
  selectedRole,
  setSelectedRole,
}) {
  return (
    <div className="space-y-3">
      <label className="block text-base font-semibold text-gray-700">
        Login As
      </label>

      <div className="grid grid-cols-3 gap-3">
        {roles.map((role) => {
          const Icon = role.icon;

          const active = selectedRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRole(role.id)}
              className={`rounded-2xl border p-4 transition-all duration-200

              ${
                active
                  ? "border-indigo-600 bg-indigo-50 shadow-md"
                  : "border-gray-200 hover:border-indigo-300 hover:shadow-sm"
              }`}
            >
              <div className="flex flex-col items-center">

                <div
                  className={`h-7 w-7 rounded-full flex items-center justify-center

                  ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <Icon size={15} />
                </div>

                <h3 className="mt-2 text-sm font-semibold text-gray-800 text-center">
                  {role.title}
                </h3>

                <p className="mt-1 text-[11px] text-gray-500 text-center leading-4">
                  {role.description}
                </p>

              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}