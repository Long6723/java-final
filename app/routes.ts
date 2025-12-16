import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("./layout/main-layout.tsx", [
    index("./routes/home.tsx"),
    route("personnel-management", "./routes/personnel-management.tsx"),
    route("department-management", "./routes/department-management.tsx"),
    route("timekeeping-management", "./routes/timekeeping-management.tsx"),
    route("contract-management", "./routes/contract-management.tsx"),
  ]),
] satisfies RouteConfig;
