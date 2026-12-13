import { permanentRedirect } from "next/navigation";

// Old path for the privacy policy. The policy lives at /policy (playbook LEG-01).
export default function PrivacyRedirect() {
  permanentRedirect("/policy");
}
