
import React, { useState } from "react";
import {
  ChevronLeft,
  UserRound,
  FolderKanban,
  Phone,
  Home,
} from "lucide-react";
import { Tooltip } from "react-tippy";
import "react-tippy/dist/tippy.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Nav = () => {
  const [openNav, setOpenNav] = useState(true);

  const menu = [
    { id: 1, title: "Home", path: "/", Icon: Home },
    { id: 2, title: "About Me", path: "/about", Icon: UserRound },
    { id: 3, title: "My Projects", path: "/projects", Icon: FolderKanban },
    { id: 4, title: "Lets Connect", path: "/contact", Icon: Phone },
  ];

  return (
    <nav className="w-full flex justify-center sm:justify-end items-center gap-3 px-4 sm:px-8 py-4">

      <motion.ul
        initial={false}
        animate={{
          x: openNav ? 0 : "-100%",
          opacity: openNav ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        className={`flex items-center justify-center gap-6 sm:gap-10 lg:gap-16 ${
          openNav ? "visible" : "invisible"
        }`}
      >
        {menu.map(({ id, title, path, Icon }) => (
          <li key={id} className="text-[#EEEEEE]">
            <Tooltip title={title} position="bottom">
              <Link
                to={path}
                aria-label={title}
                className="inline-flex items-center"
              >
                <Icon
                  className="hover:cursor-pointer hover:text-[#C72C41] transition-colors"
                  size={24}
                />
              </Link>
            </Tooltip>
          </li>
        ))}
      </motion.ul>

      <button
        type="button"
        onClick={() => setOpenNav((prev) => !prev)}
        aria-label={openNav ? "Close navigation" : "Open navigation"}
        aria-expanded={openNav}
        className="shrink-0 text-[#EEEEEE]"
      >
        <motion.div
          animate={{ rotate: openNav ? 0 : -90 }}
          transition={{ duration: 0.4 }}
        >
          <ChevronLeft size={24} />
        </motion.div>
      </button>

    </nav>
  );
};

export default Nav;