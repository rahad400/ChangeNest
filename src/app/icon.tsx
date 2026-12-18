import { ImageResponse } from "next/og";

// Code-generated favicon: forest circle, gold leaf-nest mark, CN letters.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "#173f35",
          color: "#e7b85c",
          fontSize: 28,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
        }}
      >
        CN
      </div>
    ),
    { ...size },
  );
}
