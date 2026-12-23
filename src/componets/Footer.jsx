
import React from "react";
import { Copyright } from "lucide-react";

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40
      flex items-center justify-center gap-2
      px-3 py-1 bg-black/90">

      <Copyright
        size={18}
        className="text-white shrink-0"
      />

      <div className="font-elianto-regular text-white
        text-sm sm:text-base md:text-lg">
        Ashwin Krishnan
      </div>

    </footer>
  );
};

export default Footer;