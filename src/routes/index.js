import MainLayout from "../Mainlayout/main";
import Contactus from "../Newpages/Contactus";
import Hiredeveloper from "../Newpages/Hiredeveloper";
import Home from "../Newpages/Home";
import Let from "../Newpages/Let";
import Services from "../Newpages/Services";
import Solution from "../Newpages/Solution";

export const routesData = [
  {
    path: "*",
    element: "page not found"
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "Hire",
        element: <Hiredeveloper />
      },
      {
        path: "service",
        element: <Services />
      },
      {
        path: "Solution",
        element: <Solution />
      },
      {
        path: "Contactus",
        element: <Contactus />
      },
      {
        path: "Let",
        element: <Let />
      },
    ],
  },
];