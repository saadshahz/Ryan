import { Fragment } from "react";
import { MapPin } from "lucide-react";
import { site } from "./siteConfig";

/** The official office address with a map-pin icon; used wherever the phone and email are shown. */
export default function OfficeAddress({ className = "" }: { className?: string }) {
  return (
    <address className={`office-address ${className}`.trim()}>
      <MapPin aria-hidden="true" />
      <span>
        <span className="sr-only">Office address: </span>
        {site.address.map((line, index) => (
          <Fragment key={line}>
            {index > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </span>
    </address>
  );
}
