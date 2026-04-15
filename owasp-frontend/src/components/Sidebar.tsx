// src/components/Sidebar.tsx
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaPlay, FaList } from "react-icons/fa";
import { motion } from "framer-motion";

interface NavItemProps {
  to: string;
  icon: any;
  label: string;
}

const NavItem = ({ to, icon: Icon, label }: NavItemProps) => {
  const loc = useLocation();
  const active = loc.pathname === to;

  return (
    <motion.div
      whileHover={{ scale: 1.04, x: 6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <Link
        to={to}
        className={`group flex items-center gap-3 px-4 py-3 rounded-lg
        relative overflow-hidden transition-all duration-300
        ${active
          ? "bg-[rgba(0,234,255,0.10)] text-white shadow-[0_0_20px_rgba(0,234,255,0.4)]"
          : "text-gray-300 hover:bg-white/5 hover:text-white"
        }`}
      >
        {/* Neon Glow Left Bar */}
        {active && (
          <motion.div
            layoutId="sidebar-active"
            className="absolute left-0 top-0 h-full w-[4px] bg-[#00eaff] rounded-r-md shadow-[0_0_12px_#00eaff]"
          />
        )}

        {/* Icon */}
        <div
          className={`p-2 rounded-md transition-all duration-300
          ${active
            ? "bg-[#00eaff]/20 shadow-[0_0_12px_#00eaff]"
            : "bg-white/5 group-hover:bg-white/10"
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>

        <span className="font-medium tracking-wide">{label}</span>
      </Link>
    </motion.div>
  );
};

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-72 min-h-screen p-6 panel relative overflow-hidden border-r border-white/10"
    >
      {/* BACKGROUND NEON LINES */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-10 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00eaff] to-transparent blur-sm" />
        <div className="absolute bottom-10 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00eaff] to-transparent blur-sm" />
      </div>

      {/* BRAND / LOGO */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-4 mb-10"
      >
        <div className="w-14 h-14 rounded-xl bg-[#00eaff] flex items-center justify-center 
        text-black font-extrabold text-xl shadow-[0_0_20px_#00eaff]">
          OW
        </div>

        <div>
          <div className="text-xl font-extrabold">OWASP Scanner</div>
          <div className="text-xs text-gray-400">Cyber Security Suite</div>
        </div>
      </motion.div>

      {/* NAVIGATION */}
      <nav className="flex flex-col gap-3 mt-2">
        <NavItem to="/" icon={FaHome} label="Dashboard" />
        <NavItem to="/start-scan" icon={FaPlay} label="Start Scan" />
        <NavItem to="/scan-results" icon={FaList} label="Scan Results" />
      </nav>

      {/* USER PROFILE (BOTTOM) */}
      <motion.div 
        className="mt-auto pt-8 border-t border-white/10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          whileHover={{ scale: 1.04, x: 6 }}
          transition={{ type: "spring", stiffness: 220 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-full bg-[#00eaff] text-black font-bold flex items-center justify-center shadow-[0_0_20px_#00eaff]">
            P
          </div>

          <div>
            <div className="font-semibold text-white">Parth Lahane</div>
            <div className="text-xs text-gray-400">Administrator</div>
          </div>
        </motion.div>
      </motion.div>
    </motion.aside>
  );
}
