import "server-only";

const localEventApiUrl = "http://localhost:8000";
// Live backend — EVENT_API_URL env na thakleo production-e event load hobe.
const productionEventApiUrl = "https://change-nest-backend.vercel.app";

export const eventApiUrl = (path: string): string => {
  const configuredUrl = process.env.EVENT_API_URL;
  const baseUrl =
    configuredUrl ||
    (process.env.NODE_ENV === "production"
      ? productionEventApiUrl
      : localEventApiUrl);

  return new URL(
    path.replace(/^\/+/, ""),
    `${baseUrl.replace(/\/+$/, "")}/`,
  ).toString();
};
