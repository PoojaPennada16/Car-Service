import {
  LayoutGrid,
  Building2,
  Wrench,
  Car,
  Users,
  Hammer,
  Calendar,
  Tag,
  ClipboardCheck,
  Boxes,
  Receipt,
  Briefcase,
  BarChart3,
  Settings,
} from "lucide-react";

export const SIDEBAR_CONFIG = {
  OWNER: {
    title: "Executive",
    profileRole: "Super Admin",
    items: [
      { label: "Executive", href: "/owner/dashboard", icon: LayoutGrid },
      { label: "Branches", href: "/owner/branches", icon: Building2 },
      { label: "Services", href: "/owner/services", icon: Wrench },
      { label: "Vehicles", href: "/owner/vehicles", icon: Car },
      { label: "Customers", href: "/owner/customers", icon: Users },
      { label: "Technicians", href: "/owner/technicians", icon: Hammer },
      { label: "Bookings", href: "/owner/bookings", icon: Calendar },
      { label: "Marketing", href: "/owner/marketing", icon: Tag },
      { label: "Reports", href: "/owner/reports", icon: BarChart3 },
      { label: "Settings", href: "/owner/settings", icon: Settings },
    ],
  },

  MANAGER: {
    title: "Operations",
    profileRole: "Branch Manager",
    items: [
      { label: "Operations", href: "/manager/dashboard", icon: LayoutGrid },
      { label: "Bookings", href: "/manager/bookings", icon: Calendar },
      { label: "Inspections", href: "/manager/inspections", icon: ClipboardCheck },
      { label: "Bay Floor", href: "/manager/bay-floor", icon: Boxes },
      { label: "Slot Mgmt", href: "/manager/slot-management", icon: Calendar },
      { label: "Technicians", href: "/manager/technicians", icon: Hammer },
      { label: "Vehicles", href: "/manager/vehicles", icon: Car },
      { label: "Customers", href: "/manager/customers", icon: Users },
      { label: "Coupons", href: "/manager/coupons", icon: Tag },
      { label: "Invoices", href: "/manager/invoices", icon: Receipt },
    ],
  },

  TECHNICIAN: {
    title: "Technician",
    profileRole: "Technician",
    items: [
      { label: "My Day", href: "/technician/dashboard", icon: LayoutGrid },
      { label: "My Jobs", href: "/technician/jobs", icon: Briefcase },
      { label: "Inspections", href: "/technician/inspections", icon: ClipboardCheck },
      { label: "Bays", href: "/technician/bays", icon: Boxes },
    ],
  },
};