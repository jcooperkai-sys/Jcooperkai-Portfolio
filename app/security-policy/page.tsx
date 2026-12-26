import source from "../../public/security-policy.txt?raw";
import { pageMetadata } from "../seo";
import { TextPage } from "../text-page";

export const metadata = pageMetadata({
  title: "Responsible disclosure, Cooper Eckert",
  description: "How to report a security problem on jcooperkai.com, and what good-faith testing covers.",
  path: "/security-policy",
});

export default function SecurityPolicy() {
  return <TextPage source={source} plain="/security-policy.txt" />;
}
