import { createRootRoute, createRoute } from "@tanstack/react-router";
import Layout from "./components/Layout";
import DomesticProducts from "./pages/DomesticProducts";
import Home from "./pages/Home";
import InternationalProducts from "./pages/InternationalProducts";

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const domesticRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/domestic",
  component: DomesticProducts,
});

const internationalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/international",
  component: InternationalProducts,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  domesticRoute,
  internationalRoute,
]);
