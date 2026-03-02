import { useEffect, useState } from "react";

export default function BookingButton() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const phoneNumber = "tel:+2347048678753";
  const whatsappLink =
    "https://wa.me/2347048678753?text=Hello%20Hotel%20De%20Manna,%20I%20would%20like%20to%20make%20a%20reservation.";

  return (
    <>
      {isMobile && (
        <a
          href={phoneNumber}
          className="booking-floating"
          aria-label="Book Now"
        >
          Book Now
        </a>
      )}
    </>
  );
}