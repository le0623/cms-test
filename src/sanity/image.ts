import createImageUrlBuilder from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({
  projectId: projectId || "demo",
  dataset,
});

export function urlFor(source: Parameters<ReturnType<typeof createImageUrlBuilder>["image"]>[0]) {
  return builder.image(source);
}
