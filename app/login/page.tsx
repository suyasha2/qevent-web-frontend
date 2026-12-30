
import AuthShell from "../components/AuthShell";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {

  return (

    <AuthShell>

      <LoginForm />

      <div className="benefits-card">

        <h3>More than just a ticket.</h3>

        <p>
          ♧ All your QR tickets, in one place.
        </p>

        <p>
          ♡ Save events and make your shortlist.
        </p>

        <p>
          ♧ Never miss an experience you'll love.
        </p>

      </div>

    </AuthShell>

  );

}
