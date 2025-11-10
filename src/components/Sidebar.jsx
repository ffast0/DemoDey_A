import React from "react";
import {
  Card,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  Accordion,
  AccordionHeader,
  AccordionBody,
  IconButton,
} from "@material-tailwind/react";

import { GiCookingPot } from "react-icons/gi";
import { ShoppingBagIcon, PowerIcon } from "@heroicons/react/24/solid";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export function MultiLevelSidebar() {

  const [open, setOpen] = React.useState(0);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const {t, i18n} = useTranslation()

  const handleOpen = (value) => setOpen(open === value ? 0 : value);
  const toggleTheme = () => document.documentElement.classList.toggle("dark");
  const toggleMobile = () => setMobileOpen((prev) => !prev);
  const changeLang = (lng) => {
  i18n.changeLanguage(lng);
};

  return (
    <>
      <div className="fixed top-4 left-4 z-50 lg:hidden">

        <IconButton
          variant="text"
          onClick={toggleMobile}
          className="p-2 bg-white dark:bg-gray-900 shadow-lg"
          ripple={false}
        >
          
          {mobileOpen ? (
            <XMarkIcon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-gray-700 dark:text-gray-200" />
          )}
        </IconButton>

      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleMobile}
        />
      )}

     
  <Card
    className={`
      
      fixed inset-y-0 left-0 z-50 w-64 p-4
      bg-white dark:bg-gray-900
      rounded-xl shadow-2xl shadow-black/30
      transform transition-transform duration-300 ease-in-out
      ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
      lg:translate-x-0 lg:static lg:shadow-none lg:rounded-none
    `}
  >
    <div className="mb-6 border-b border-gray-200 dark:border-gray-700 pb-4 flex items-center justify-between">
      <Typography variant="h5" className="text-gray-800 dark:text-gray-100">
        {t("appName")}
      </Typography>

      <div className="flex space-x-2">
        <button
          onClick={() => changeLang("en")}
          className={`px-2 py-1 rounded text-sm ${i18n.language === "en" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"}`}
        >
          EN
        </button>
        <button
          onClick={() => changeLang("ru")}
          className={`px-2 py-1 rounded text-sm ${i18n.language === "ru" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"}`}
        >
          RU
        </button>
        <button
          onClick={() => changeLang("uz")}
          className={`px-2 py-1 rounded text-sm ${i18n.language === "uz" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"}`}
        >
          UZ
        </button>
      </div>
    </div>

    <List className="space-y-2">
      <Accordion open={open === 1} icon={<ChevronDownIcon strokeWidth={2.5} className={`mx-auto h-4 w-4 transition-transform ${open === 1 ? "rotate-180" : ""} text-gray-600 dark:text-gray-300`} />}>
        <ListItem className="p-0" selected={open === 1}>
          <AccordionHeader onClick={() => handleOpen(1)} className="flex items-center p-3 rounded-lg hover:bg-blue-gray-50 dark:hover:bg-gray-800 hover:shadow-md dark:hover:shadow-black/20 transition-all duration-200">
            <ListItemPrefix><GiCookingPot className="h-5 w-5 text-red-500" /></ListItemPrefix>
            <Typography className="flex-grow font-normal text-gray-700 dark:text-gray-200">{t("foodMenu")}</Typography>
          </AccordionHeader>
        </ListItem>
        <AccordionBody className="py-1">
          <List className="pl-6 space-y-1">
            <Link to="/" onClick={toggleMobile}>
              <ListItem className="flex items-center p-2 rounded-lg hover:bg-blue-gray-50 dark:hover:bg-gray-800 hover:shadow-sm dark:hover:shadow-black/10 transition-all duration-200">
                <ListItemPrefix><ChevronRightIcon strokeWidth={3} className="h-4 w-4 text-red-400" /></ListItemPrefix>
                <Typography className="font-normal text-gray-700 dark:text-gray-200">{t("foodCards")}</Typography>
              </ListItem>
            </Link>
            <Link to="foodCreate" onClick={toggleMobile}>
              <ListItem className="flex items-center p-2 rounded-lg hover:bg-blue-gray-50 dark:hover:bg-gray-800 hover:shadow-sm dark:hover:shadow-black/10 transition-all duration-200">
                <ListItemPrefix><ChevronRightIcon strokeWidth={3} className="h-4 w-4 text-red-400" /></ListItemPrefix>
                <Typography className="font-normal text-gray-700 dark:text-gray-200">{t("createCard")}</Typography>
              </ListItem>
            </Link>
          </List>
        </AccordionBody>
      </Accordion>

      <Accordion open={open === 2} icon={<ChevronDownIcon strokeWidth={2.5} className={`mx-auto h-4 w-4 transition-transform ${open === 2 ? "rotate-180" : ""} text-gray-600 dark:text-gray-300`} />}>
        <ListItem className="p-0" selected={open === 2}>
          <AccordionHeader onClick={() => handleOpen(2)} className="flex items-center p-3 rounded-lg hover:bg-blue-gray-50 dark:hover:bg-gray-800 hover:shadow-md dark:hover:shadow-black/20 transition-all duration-200">
            <ListItemPrefix><ShoppingBagIcon className="h-5 w-5 text-green-500" /></ListItemPrefix>
            <Typography className="flex-grow font-normal text-gray-700 dark:text-gray-200">{t("shopMenu")}</Typography>
          </AccordionHeader>
        </ListItem>
        <AccordionBody className="py-1">
          <List className="pl-6 space-y-1">
            <Link to="/shop" onClick={toggleMobile}>
              <ListItem className="flex items-center p-2 rounded-lg hover:bg-blue-gray-50 dark:hover:bg-gray-800 hover:shadow-sm dark:hover:shadow-black/10 transition-all duration-200">
                <ListItemPrefix><ChevronRightIcon strokeWidth={3} className="h-4 w-4 text-green-400" /></ListItemPrefix>
                <Typography className="font-normal text-gray-700 dark:text-gray-200">{t("shopCards")}</Typography>
              </ListItem>
            </Link>
            <Link to="shopCreate" onClick={toggleMobile}>
              <ListItem className="flex items-center p-2 rounded-lg hover:bg-blue-gray-50 dark:hover:bg-gray-800 hover:shadow-sm dark:hover:shadow-black/10 transition-all duration-200">
                <ListItemPrefix><ChevronRightIcon strokeWidth={3} className="h-4 w-4 text-green-400" /></ListItemPrefix>
                <Typography className="font-normal text-gray-700 dark:text-gray-200">{t("createCardShort")}</Typography>
              </ListItem>
            </Link>
          </List>
        </AccordionBody>
      </Accordion>

      <button onClick={toggleTheme}>
        <ListItem className="flex items-center p-3 mt-4 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 hover:shadow-md dark:hover:shadow-black/20 transition-all duration-200 cursor-pointer">
          <ListItemPrefix><PowerIcon className="h-5 w-5 text-purple-500" /></ListItemPrefix>
          <Typography className="font-normal text-gray-700 dark:text-gray-200">{t("darkMode")}</Typography>
        </ListItem>
      </button>
    </List>
  </Card>
    </>
  );
}
