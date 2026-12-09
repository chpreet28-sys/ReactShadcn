import React from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "./components/ui/navigation-menu";
import { Link, NavLink } from "react-router-dom";

type navProps = {
  activeTab: string;
  setActiveTab: (value: string) => void;
};

export const Navbar = ({ activeTab, setActiveTab }: navProps) => {
  return (
    <div>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink
            onClick={() => setActiveTab("all")}
              render={
                <NavLink
                  to="/all"
                  className={({ isActive }) =>
                    `${navigationMenuTriggerStyle()} ${isActive ? "bg-blue-600 text-black hover:bg-blue-700 hover:text-white" : "text-gray-600"}`
                  }
                />
              }
            >
              All Tasks
            </NavigationMenuLink>{" "}
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
            onClick={() => setActiveTab("pending")}
              render={
                <NavLink
                  to="/pending"
                  className={({ isActive }) =>
                    `${navigationMenuTriggerStyle()} ${isActive ? "bg-blue-600 text-black hover:bg-blue-700 hover:text-white" : "text-gray-600"}`
                  }
                />
              }
            >
              Pending Tasks
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
            onClick={() => setActiveTab("completed")}
              render={
                <NavLink
                  to="/completed"
                  className={({ isActive }) =>
                    `${navigationMenuTriggerStyle()} ${isActive ? "bg-blue-600 text-black hover:bg-blue-700 hover:text-white" : "text-gray-600"}`
                  }
                />
              }
            >
              Completed Tasks
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};
