
import Link from "next/link";
import Image from "next/image";

interface AuthShellProps {
  children: React.ReactNode;
}

export default function AuthShell({
  children,
}: AuthShellProps) {

  return (
    <div className="auth-page">

      {/* NAVBAR */}

      <header className="navbar">

        <Link href="/login" className="logo">

          <Image
            src="/images/logo.png"
            alt="QEvent Logo"
            width={70}
            height={70}
            priority
          />

          <span>QEvent</span>

        </Link>


        <nav className="nav-links">

          <Link href="/login">Discover</Link>

          <a href="#categories">Categories</a>

          <a href="#organizers">For organizers</a>

        </nav>


        <div className="nav-actions">

          <Link href="/login">
            Log in
          </Link>

          <Link
            href="/register"
            className="nav-button"
          >
            Create an account
          </Link>

        </div>

      </header>


      {/* HERO SECTION */}

      <section className="hero-banner">

        <div className="hero-content">

          <div className="breadcrumb">
            Home <span>›</span> Your QEvent account
          </div>

          <h1>
            Your people. Your plans. Your QEvent.
          </h1>

          <p>
            One account for every experience.
            Join the community or pick up where you left off.
          </p>

        </div>


        <div className="security-card">

          <div className="security-icon">
            ♢
          </div>

          <div>
            <strong>Your details stay yours</strong>

            <small>
              Secure and private, always.
            </small>
          </div>

        </div>

      </section>


      {/* MAIN CONTENT */}

      <main className="auth-main">

        {children}


        <div className="support-row">

          <span>
            Organizing an event? Your QEvent account works for that, too.
          </span>

          <a href="mailto:support@qevent.com">
            Need help? Contact support →
          </a>

        </div>

      </main>


      {/* FOOTER */}

      <footer className="footer">

        <span>
          © 2026 QEvent. All rights reserved.
        </span>

        <div>

          <a href="#privacy">Privacy policy</a>

          <a href="#terms">Terms of service</a>

          <span>English · NPR</span>

        </div>

      </footer>

    </div>
  );
}
