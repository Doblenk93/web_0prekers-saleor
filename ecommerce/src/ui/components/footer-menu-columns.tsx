import Link from "next/link";
import type { MenuItem } from "@/lib/menus/get-menu-data";
import { getMenuItemHref, getMenuItemLabel } from "@/lib/menus/menu-item-utils";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { NavHrefLink } from "@/ui/atoms/nav-href-link";
import { Youtube, Music2, Instagram, Facebook, ShoppingBag, Store, MapPin } from "lucide-react";

const socialLinks = [
    { label: "YouTube-0prekers", href: "https://youtube.com/@0prekers", icon: Youtube },
    { label: "TikTok-0prekers", href: "https://tiktok.com/@0prekers", icon: Music2 },
    { label: "Instagram-0prekers", href: "https://instagram.com/@0prekers", icon: Instagram },
    { label: "Facebook-0prekers", href: "https://facebook.com/@0prekers", icon: Facebook },
];

const visitLinks = [
    { label: "Shopee-0prekers", href: "https://shopee.co.id/0prekers", icon: ShoppingBag },
    { label: "TikTok Shop-0prekers", href: "https://tiktok.com/@0prekers", icon: Store },
    { label: "Tokopedia-0prekers", href: "https://tokopedia.com/0pre", icon: ShoppingBag },
    { label: "Google Maps-0prekers", href: "https://maps.google.com/maps?q=0prekers", icon: MapPin },
];

function FooterMenuChildLink({ child }: { child: MenuItem }) {
    const href = getMenuItemHref(child);
    const label = getMenuItemLabel(child);
    if (!href || !label) return null;

    if (child.category || child.collection || child.page) {
        return (
            <LinkWithChannel
                href={href}
                prefetch={false}
                className="text-sm text-inverse-subtle transition-colors hover:text-inverse"
            >
                {label}
            </LinkWithChannel>
        );
    }

    return (
        <NavHrefLink
            href={href}
            prefetch={false}
            className="text-sm text-inverse-subtle transition-colors hover:text-inverse"
        >
            {label}
        </NavHrefLink>
    );
}

export function FooterMenuColumns({ items }: { items: MenuItem[] }) {
    if (items.length === 0) {
        return (
            <>
                {/* Bagian Follow Me & Sosial Media */}
                <div>
                    <h4 className="mb-4 text-sm font-medium text-inverse">Follow Me</h4>
                    <ul className="space-y-3">
                        {socialLinks.map((social) => {
                            const IconComponent = social.icon;
                            return (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-inverse-subtle transition-colors hover:text-inverse"
                                    >
                                        <IconComponent className="w-4 h-4" />
                                        <span>{social.label}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Bagian Visit Me (Marketplace & Maps) */}
                <div>
                    <h4 className="mb-4 text-sm font-medium text-inverse">Visit Me</h4>
                    <ul className="space-y-3">
                        {visitLinks.map((visit) => {
                            const IconComponent = visit.icon;
                            return (
                                <li key={visit.label}>
                                    <a
                                        href={visit.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm text-inverse-subtle transition-colors hover:text-inverse"
                                    >
                                        <IconComponent className="w-4 h-4" />
                                        <span>{visit.label}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </>
        );
    }

    return (
        <>
            {items.map((item) => (
                <div key={item.id}>
                    <h4 className="mb-4 text-sm font-medium text-inverse">{item.name}</h4>
                    <ul className="space-y-3">
                        {item.children?.map((child) => (
                            <li key={child.id}>
                                <FooterMenuChildLink child={child} />
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}