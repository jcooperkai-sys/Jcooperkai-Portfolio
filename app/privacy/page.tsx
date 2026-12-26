import source from "../../public/privacy.txt?raw";
import { PageJsonLd, pageMetadata } from "../seo";
import { TextPage } from "../text-page";

export const metadata = pageMetadata({
  title: "Privacy and local files, Cooper Eckert",
  description: "What jcooperkai.com does with your data: no accounts, cookies, analytics or third-party requests.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <>
      <PageJsonLd name="Privacy and local files, Cooper Eckert" path="/privacy" />
      <TextPage source={source} plain="/privacy.txt" />
    </>
  );
}
