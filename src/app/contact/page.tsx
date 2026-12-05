import type { Metadata } from "next";

export const metadata: Metadata = { title: "contact.json", description: "Get in touch with Elie Bou Absi." };

const key = (k: string) => <span className="text-sky">&quot;{k}&quot;</span>;
const str = (v: string) => <span className="text-lime">&quot;{v}&quot;</span>;

export default function Contact() {
  return (
    <pre className="overflow-x-auto text-base leading-loose md:text-lg">
      {"{\n  "}
      {key("name")}: {str("Elie Bou Absi")},{"\n  "}
      {key("role")}: {str("Full-stack developer (.NET, web, mobile)")},{"\n  "}
      {key("location")}: {str("Gothenburg, SE")},{"\n  "}
      {key("email")}: <a href="mailto:bouabsielie+Portfolio@gmail.com">&quot;send a message →&quot;</a>,{"\n  "}
      {key("github")}:{" "}
      <a href="https://github.com/Elieez" target="_blank" rel="noopener noreferrer">
        &quot;@Elieez&quot;
      </a>
      ,{"\n  "}
      {key("linkedin")}:{" "}
      <a href="https://www.linkedin.com/in/elie-bou-absi-5b722123a/" target="_blank" rel="noopener noreferrer">
        &quot;elie-bou-absi&quot;
      </a>
      {"\n}"}
    </pre>
  );
}
