import { permanentRedirect } from "next/navigation";

// Preserve old /hosteleria links now that the hospitality landing is the homepage.
export default function HosteleriaPage() {
  permanentRedirect("/");
}
