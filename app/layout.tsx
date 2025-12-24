// 1. 기존에 있던 metadata와 제가 드린 설정을 하나로 합칩니다.
export const metadata = {
  title: "NextQR",
  description: "QR Code Scanner & Generator PWA",
  manifest: "/manifest.json", // PWA 설정에 필수
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NextQR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        {/* iOS PWA를 위한 추가 메타 태그 */}
        <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, viewport-fit=cover" />
      </head>
      <body>{children}</body>
    </html>
  );
}