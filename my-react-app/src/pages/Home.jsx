import LegacyBadge from "../components/LegacyBadge";
import ContactForm from "../components/ContactForm";
import withLogger from "../hoc/withLogger";

const LoggedBadge = withLogger(LegacyBadge, "LegacyBadge");

export default function Home() {
  return (
    <div className="container">
      <h1>Hi, I'm Your Name</h1>
      <LoggedBadge label="Kudos" />
      <h2>Contact</h2>
      <ContactForm />
    </div>
  );
}