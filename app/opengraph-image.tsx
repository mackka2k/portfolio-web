import { ImageResponse } from "next/og";
import { siteConfig } from "./_lib/constants";

export const runtime = "edge";
export const alt = `${siteConfig.name} — Web & Mobile Developer`;
export const size = {
	width: 1200,
	height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					padding: "72px",
					background: "linear-gradient(135deg, #0a0a0a 0%, #141414 55%, #0d1f16 100%)",
					color: "#f5f5f4",
					fontFamily: "sans-serif",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "12px",
						fontSize: "24px",
						fontWeight: 600,
						letterSpacing: "0.14em",
						textTransform: "uppercase",
						color: "#22c55e",
					}}
				>
					<div
						style={{
							width: "12px",
							height: "12px",
							borderRadius: "9999px",
							background: "#22c55e",
						}}
					/>
					Based in Lithuania
				</div>

				<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
					<div
						style={{
							fontSize: "68px",
							fontWeight: 800,
							lineHeight: 1.1,
							letterSpacing: "-0.02em",
						}}
					>
						{siteConfig.name}
					</div>
					<div
						style={{
							fontSize: "34px",
							fontWeight: 500,
							color: "#a8a29e",
						}}
					>
						Web &amp; Mobile Developer — React, Next.js, React Native, TypeScript
					</div>
				</div>

				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						fontSize: "22px",
						color: "#78716c",
						borderTop: "1px solid #262626",
						paddingTop: "28px",
					}}
				>
					<span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
					<span style={{ color: "#22c55e" }}>Portfolio</span>
				</div>
			</div>
		),
		{
			...size,
		}
	);
}
