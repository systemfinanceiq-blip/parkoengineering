import { ContentAnchor, ContentValue, ContentImage, ContentVideo, useContentCollection } from "@/components/WebsiteContent";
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
              <ContentImage contentKey="media:SiteFooter:0" src={logo} alt="Parko P. Engineering Ltd." className="h-full w-full object-contain" />
            </span>
            <span className="font-display font-extrabold tracking-tight text-base leading-none"><ContentValue value={"PARKO P. ENGINEERING"} /><span className="block text-[10px] font-medium tracking-[0.22em] text-primary-foreground/70 mt-1"><ContentValue value={"BUILD SMART · YOU DREAM IT · WE BUILD IT"} /></span>
            </span>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/75 leading-relaxed italic"><ContentValue value={"\"Build smart. You Dream It. We Build It.\""} /></p>
          <p className="mt-3 text-sm text-primary-foreground/75 leading-relaxed"><ContentValue value={"Delivering structural excellence in commercial, residential and civil infrastructure projects across Ghana."} /></p>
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
              <ContentAnchor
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
              </ContentAnchor>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.22em] text-accent"><ContentValue value={"COMPANY"} /></h4>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/services", label: "Services" },
              { to: "/portfolio", label: "Portfolio" },
              { to: "/gallery", label: "Gallery" },
              { to: "/for-sale", label: "For Sale" },
              { to: "/team", label: "Team" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-primary-foreground/80 hover:text-accent transition-colors">
                  <ContentValue value={l.label} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.22em] text-accent"><ContentValue value={"SPECIALIZATIONS"} /></h4>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li><ContentValue value={"Construction Site Supervision"} /></li>
            <li><ContentValue value={"Architectural Drawings"} /></li>
            <li><ContentValue value={"Project Management"} /></li>
            <li><ContentValue value={"Land Surveys"} /></li>
            <li><ContentValue value={"Crane & Tipper Operations"} /></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.22em] text-accent"><ContentValue value={"GET IN TOUCH"} /></h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <span className="text-primary-foreground/85"><ContentValue value={"0247 253 905"} /><br/><ContentValue value={"0572 011 270"} /></span>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <ContentAnchor href="mailto:parkopengineering@gmail.com" className="text-primary-foreground/85 hover:text-accent"><ContentValue value={"parkopengineering@gmail.com"} /></ContentAnchor>
            </li>
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
              <span className="text-primary-foreground/85"><ContentValue value={"Accra, Ghana"} /></span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-wide py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/65">
          <Link to="/admin" className="hover:text-accent">Admin Portal</Link>
          <p><ContentValue value={"©"} />{new Date().getFullYear()}<ContentValue value={"Parko Engineering Limited. All rights reserved."} /></p>
          <div className="flex gap-5">
            <ContentAnchor href="#" className="hover:text-accent"><ContentValue value={"Privacy Policy"} /></ContentAnchor>
            <ContentAnchor href="#" className="hover:text-accent"><ContentValue value={"Terms of Service"} /></ContentAnchor>
            <ContentAnchor href="#" className="hover:text-accent"><ContentValue value={"Cookie Policy"} /></ContentAnchor>
          </div>
        </div>
      </div>
    </footer>
  );
}
