import { GoogleTagManager } from "@next/third-parties/google";
import { Html, Head, Main, NextScript } from "next/document";
import CookieConsent from "react-cookie-consent";
import Link from "next/link";

export default function Document() {
  return (
    <Html lang="en">
      <Head></Head>

      <GoogleTagManager gtmId="GTM-XYZ" />

      <body>
        <Main />
        <NextScript />
      </body>

      <CookieConsent
        location="bottom"
        buttonText="Accept All"
        declineButtonText="Decline"
        enableDeclineButton
        cookieName="yourAppCookieConsent"
        style={{ background: "#2B373B", color: "#FFF" }}
        buttonStyle={{
          backgroundColor: "#4CAF50",
          color: "#FFF",
          fontSize: "14px",
        }}
        declineButtonStyle={{
          backgroundColor: "#f44336",
          color: "#FFF",
          fontSize: "14px",
        }}
        expires={365} // Number of days before the cookie expires
        onAccept={() => {
          // Add functionality when user accepts cookies
          console.log("Cookies accepted");
        }}
        onDecline={() => {
          // Add functionality when user declines cookies
          console.log("Cookies declined");
        }}
      >
        This website uses cookies to enhance your experience. By using our
        website, you consent to the use of cookies. You can read more in our{" "}
        <Link href="/privacy-policy">
          <a>privacy policy</a>
        </Link>
        .
      </CookieConsent>
    </Html>
  );
}
