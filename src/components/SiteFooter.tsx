import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/parko-logo.jpeg";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center bg-background rounded-sm p-1">
              <img src={logo} alt="Parko P. Engineering Ltd." className="h-full w-full object-contain" />
            </span>
            <span className="font-display font-extrabold tracking-tight text-base leading-none">
              PARKO P. ENGINEERING
              <span className="block text-[10px] font-medium tracking-[0.22em] text-primary-foreground/70 mt-1">
                BUILD SMART · YOU DREAM IT · WE BUILD IT
              </span>
            </span>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/75 leading-relaxed italic">
            "Build smart. You Dream It. We Build It."
          </p>
          <p className="mt-3 text-sm text-primary-foreground/75 leading-relaxed">
            Delivering structural excellence in commercial, residential and civil infrastructure
            projects across Ghana.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { Icon: Facebook, platform: "Facebook", href: "https://www.facebook.com/asiedu.lestos" },
              {
                platform: "TikTok",
                href: "https://www.tiktok.com/@parkopengineeringltd",
                render: () => (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                ),
              },
              { Icon: Instagram, platform: "Instagram", href: "https://www.instagram.com/parko_p_engineering_ltd" },
            ].map(({ Icon, platform, href, render }) => (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  // Preview/iframe sandboxes can block plain target="_blank" navigations.
                  e.preventDefault();
                  const win = window.open(href, "_blank", "noopener,noreferrer");
                  if (!win) window.top!.location.href = href;
                }}
                aria-label={`Parko Engineering on ${platform}`}
                className="grid h-9 w-9 place-items-center rounded-sm border border-primary-foreground/20 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
              >
                {render ? render() : <Icon className="h-4 w-4" />}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.22em] text-accent">COMPANY</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/services", label: "Services" },
              { to: "/portfolio", label: "Portfolio" },
              { to: "/gallery", label: "Gallery" },
              { to: "/team", label: "Team" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-primary-foreground/80 hover:text-accent transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.22em] text-accent">SPECIALIZATIONS</h4>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li>Construction Site Supervision</li>
            <li>Architectural Drawings</li>
            <li>Project Management</li>
            <li>Land Surveys</li>
            <li>Crane &amp; Tipper Operations</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.22em] text-accent">GET IN TOUCH</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <span className="text-primary-foreground/85">0247 253 905<br/>0572 011 270</span>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <a href="mailto:parkopengineering@gmail.com" className="text-primary-foreground/85 hover:text-accent">
                parkopengineering@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <span className="text-primary-foreground/85">Accra, Ghana</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-wide py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/65">
          <p>© {new Date().getFullYear()} Parko Engineering Limited. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
            <a href="#" className="hover:text-accent">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
