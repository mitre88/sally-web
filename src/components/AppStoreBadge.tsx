import Image from "next/image";
import { APP_STORE_URL } from "@/lib/appStore";

// Official App Store badge, linked to the listing.
// The artwork is 119.66407 x 40; it is shown at 52 px tall, unmodified.
export default function AppStoreBadge() {
  return (
    <a
      href={APP_STORE_URL}
      aria-label="Download on the App Store"
      target="_blank"
      rel="noopener"
      className="inline-block shrink-0"
    >
      <Image src="/badge-en.svg" alt="" width={156} height={52} unoptimized />
    </a>
  );
}
