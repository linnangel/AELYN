import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  Trash2,
  Package,
  Truck,
  Bell,
  MapPin,
  CalendarClock,
  Camera,
  CreditCard,
  RotateCcw,
  FileCheck,
  Scale,
  Tag,
  type LucideIcon,
} from "lucide-react";

type Item = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

type SupportPage = {
  title: string;
  intro?: string;
  items: Item[];
};

const supportPages: Record<string, SupportPage> = {
  contact: {
    title: "Contact",
    intro: "We're happy to help.",
    items: [
      {
        icon: Mail,
        label: "Email",
        value: "aelyn@gmail.com",
        href: "mailto:aelyn@gmail.com",
      },
      {
        icon: Clock,
        label: "Business Hours",
        value: "Mon–Fri, 09:00–17:00",
      },
      {
        icon: MessageCircle,
        label: "Response Time",
        value: "Within 2 business days",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    items: [
      {
        icon: ShieldCheck,
        label: "Data Use",
        value: "Accounts, orders, and support only",
      },
      {
        icon: Scale,
        label: "Data Sharing",
        value: "We never sell your personal data",
      },
      {
        icon: Trash2,
        label: "Your Data",
        value: "Request access or deletion via email",
        href: "mailto:aelyn@gmail.com",
      },
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    items: [
      {
        icon: FileCheck,
        label: "Accuracy",
        value: "Provide correct account and order info",
      },
      {
        icon: Scale,
        label: "Usage",
        value: "Use the site lawfully",
      },
      {
        icon: Tag,
        label: "Changes",
        value: "Prices and availability may change",
      },
      {
        icon: Package,
        label: "Orders",
        value: "Subject to confirmation and stock",
      },
    ],
  },
  "shipping-policy": {
    title: "Shipping Policy",
    items: [
      {
        icon: Package,
        label: "Processing",
        value: "2–4 business days",
      },
      {
        icon: Truck,
        label: "Delivery",
        value: "Estimates vary by destination",
      },
      {
        icon: Bell,
        label: "Updates",
        value: "Notified when your order ships",
      },
      {
        icon: MapPin,
        label: "Address",
        value: "Double-check before ordering",
      },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    items: [
      {
        icon: CalendarClock,
        label: "Claim Window",
        value: "Within 7 days of delivery",
      },
      {
        icon: Camera,
        label: "Required",
        value: "Order number and photos",
      },
      {
        icon: CreditCard,
        label: "Refund Method",
        value: "Original payment method",
      },
      {
        icon: RotateCcw,
        label: "Change of Mind",
        value: "Reviewed case by case",
      },
    ],
  },
};

export default function Support() {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? supportPages[slug] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!page) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900">
          Support Page Not Found
        </h1>
        <Link
          to="/"
          className="inline-block mt-6 text-[#E92426] underline underline-offset-2 hover:text-[#B81D1E]"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#E92426]">
        Aelyn Support
      </p>
      <h1 className="mt-3 text-4xl font-bold text-gray-900">{page.title}</h1>
      {page.intro && <p className="mt-3 text-gray-500">{page.intro}</p>}

      <ul className="mt-8 divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
        {page.items.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex items-center gap-4 p-4 sm:p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#E92426]">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                {label}
              </p>
              {href ? (
                <a
                  href={href}
                  className="text-base font-medium text-gray-900 hover:text-[#E92426] break-words"
                >
                  {value}
                </a>
              ) : (
                <p className="text-base font-medium text-gray-900">{value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <Link
        to="/"
        className="inline-block mt-10 text-sm font-semibold text-[#E92426] underline underline-offset-2 hover:text-[#B81D1E] transition-colors"
      >
        Back to Home
      </Link>
    </article>
  );
}