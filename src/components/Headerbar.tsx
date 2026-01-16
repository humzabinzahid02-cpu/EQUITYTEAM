"use client";
import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

type MenuItemType = {
  name: string;
  path: string;
  submenu?: MenuItemType[];
};

const Navbar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState("/dashboard");

  const menuItems: MenuItemType[] = [
    {
      name: "PROPERTIES",
      path: "/properties",
      submenu: [
        { name: "All Properties", path: "/properties/all" },
        { name: "For Sale", path: "/properties/sale" },
        { name: "For Rent", path: "/properties/rent" },
      ],
    },
    {
      name: "SERVICES",
      path: "/services",
      submenu: [
        { name: "Property Management", path: "/services/management" },
        { name: "Valuation", path: "/services/valuation" },
        { name: "Consultation", path: "/services/consultation" },
      ],
    },
    {
      name: "AREAS WE SERVE",
      path: "/areas",
      submenu: [
        { name: "Downtown", path: "/areas/downtown" },
        { name: "Suburbs", path: "/areas/suburbs" },
        { name: "Commercial", path: "/areas/commercial" },
      ],
    },
    {
      name: "RESOURCES",
      path: "/resources",
      submenu: [
        { name: "Blog", path: "/resources/blog" },
        { name: "Guides", path: "/resources/guides" },
        { name: "FAQs", path: "/resources/faqs" },
      ],
    },
    {
      name: "COMPANY",
      path: "/company",
      submenu: [
        { name: "About Us", path: "/company/about" },
        { name: "Team", path: "/company/team" },
        { name: "Careers", path: "/company/careers" },
      ],
    },
  ];

  const handleNavClick = (item: MenuItemType) => {
    if (!item.submenu) {
      setCurrentPath(item.path);
      setIsMobileOpen(false);
    } else {
      setOpenDropdown(openDropdown === item.name ? null : item.name);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b-2 border-yellow-500 shadow-lg">
        <div className="px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Desktop Menu - Left Side */}
            <div className="hidden lg:flex items-center space-x-1">
              {menuItems.slice(0, 3).map((item) => (
                <div key={item.name} className="relative group">
                  <button
                    onClick={() => handleNavClick(item)}
                    className={`px-4 py-2 rounded-md text-xs font-semibold transition-all duration-200 flex items-center gap-1 ${
                      currentPath === item.path
                        ? "text-yellow-500"
                        : "text-white hover:text-yellow-500"
                    }`}
                  >
                    {item.name}
                    {item.submenu && (
                      <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {item.submenu && (
                    <div className="absolute left-0 mt-0 w-48 bg-black border border-yellow-500/30 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                      {item.submenu.map((subitem) => (
                        <button
                          key={subitem.name}
                          onClick={() => {
                            setCurrentPath(subitem.path);
                            setIsMobileOpen(false);
                          }}
                          className={`block w-full text-left px-4 py-2 text-xs font-semibold transition-colors ${
                            currentPath === subitem.path
                              ? "bg-yellow-500/20 text-yellow-500"
                              : "text-gray-300 hover:bg-yellow-500/10 hover:text-yellow-500"
                          }`}
                        >
                          {subitem.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Logo - Center */}
            <div className="flex-shrink-0 flex items-center justify-center mx-8">
              <img 
                src="/logo.png" 
                alt="EquityTeam Logo" 
                className="h-10 object-contain"
              />
            </div>

            {/* Desktop Menu - Right Side */}
            <div className="hidden lg:flex items-center space-x-1">
              {menuItems.slice(3).map((item) => (
                <div key={item.name} className="relative group">
                  <button
                    onClick={() => handleNavClick(item)}
                    className={`px-4 py-2 rounded-md text-xs font-semibold transition-all duration-200 flex items-center gap-1 ${
                      currentPath === item.path
                        ? "text-yellow-500"
                        : "text-white hover:text-yellow-500"
                    }`}
                  >
                    {item.name}
                    {item.submenu && (
                      <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {item.submenu && (
                    <div className="absolute left-0 mt-0 w-48 bg-black border border-yellow-500/30 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                      {item.submenu.map((subitem) => (
                        <button
                          key={subitem.name}
                          onClick={() => {
                            setCurrentPath(subitem.path);
                            setIsMobileOpen(false);
                          }}
                          className={`block w-full text-left px-4 py-2 text-xs font-semibold transition-colors ${
                            currentPath === subitem.path
                              ? "bg-yellow-500/20 text-yellow-500"
                              : "text-gray-300 hover:bg-yellow-500/10 hover:text-yellow-500"
                          }`}
                        >
                          {subitem.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Contact Button */}
            <div className="hidden lg:flex items-center gap-4">
              <button 
                onClick={() => setCurrentPath("/contact")}
                className="px-6 py-2 border-2 border-yellow-500 text-yellow-500 rounded-md font-semibold text-xs hover:bg-yellow-500 hover:text-black transition-colors duration-200"
              >
                CONTACT US
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-yellow-500 hover:bg-yellow-500/10 focus:outline-none"
              >
                {isMobileOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileOpen && (
            <div className="lg:hidden bg-black border-t border-yellow-500/30 py-2">
              {menuItems.map((item) => (
                <div key={item.name}>
                  <button
                    onClick={() => handleNavClick(item)}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold transition-colors flex items-center justify-between ${
                      currentPath === item.path
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "text-white hover:bg-yellow-500/10 hover:text-yellow-500"
                    }`}
                  >
                    {item.name}
                    {item.submenu && (
                      <ChevronDown
                        className={`h-3 w-3 transition-transform ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Mobile Submenu */}
                  {item.submenu && openDropdown === item.name && (
                    <div className="bg-yellow-500/5 border-l-2 border-yellow-500/30">
                      {item.submenu.map((subitem) => (
                        <button
                          key={subitem.name}
                          onClick={() => {
                            setCurrentPath(subitem.path);
                            setIsMobileOpen(false);
                          }}
                          className={`block w-full text-left px-8 py-2 text-xs font-semibold transition-colors ${
                            currentPath === subitem.path
                              ? "bg-yellow-500/20 text-yellow-500"
                              : "text-gray-300 hover:bg-yellow-500/10 hover:text-yellow-500"
                          }`}
                        >
                          {subitem.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Contact Button */}
              <div className="px-4 py-2">
                <button 
                  onClick={() => {
                    setCurrentPath("/contact");
                    setIsMobileOpen(false);
                  }}
                  className="w-full px-4 py-2 border-2 border-yellow-500 text-yellow-500 rounded-md font-semibold text-xs hover:bg-yellow-500 hover:text-black transition-colors duration-200"
                >
                  CONTACT US
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>
    </>
  );
};

export default Navbar;