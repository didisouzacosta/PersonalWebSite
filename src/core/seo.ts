export const siteUrl = "https://adrianosouzacosta.com.br";
export const duoTakeSiteUrl = "https://duotake.app";
export const defaultOgImage = "https://avatars.githubusercontent.com/u/11352503?v=4";
export const appAssetBaseUrl = "https://pub-81dc0daed73f4a358469301b9b80f493.r2.dev/apps/";

export type SeoLanguage = "en" | "pt-br";

const siteAssetBaseUrl = "https://pub-81dc0daed73f4a358469301b9b80f493.r2.dev/site/";

export const siteShareImages: Record<SeoLanguage, { url: string; alt: string }> = {
    en: {
        url: `${siteAssetBaseUrl}site-share-en.jpg`,
        alt: "Adriano Souza Costa, iOS & macOS developer, alongside the PotionPals, DuoTake, KuboRush, LoopSize and GiggleFace app icons.",
    },
    "pt-br": {
        url: `${siteAssetBaseUrl}site-share-pt-br.jpg`,
        alt: "Adriano Souza Costa, desenvolvedor iOS & macOS, ao lado dos ícones dos apps PotionPals, DuoTake, KuboRush, LoopSize e GiggleFace.",
    },
};

export interface AlternateLocale {
    lang: string;
    path: string;
}

export type JsonLdValue = Record<string, unknown> | Record<string, unknown>[];

export function absoluteUrl(pathOrUrl: string): string {
    if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
        return pathOrUrl;
    }

    return new URL(normalizePath(pathOrUrl), siteUrl).toString();
}

export function absoluteAssetUrl(pathOrUrl: string): string {
    if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
        return pathOrUrl;
    }

    const cleanPath = pathOrUrl.split("?")[0].split("#")[0];
    const withLeadingSlash = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;

    return new URL(withLeadingSlash, siteUrl).toString();
}

export function resolveAppAssetUrl(pathOrUrl: string): string {
    if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://") || pathOrUrl.startsWith("/")) {
        return pathOrUrl;
    }

    return `${appAssetBaseUrl}${pathOrUrl}`;
}

export function normalizePath(path: string): string {
    if (!path || path === "/") {
        return "/";
    }

    const cleanPath = path.split("?")[0].split("#")[0];
    const withLeadingSlash = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;

    return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function localizedAlternates(enPath: string, ptBrPath: string): AlternateLocale[] {
    return [
        { lang: "en", path: enPath },
        { lang: "pt-BR", path: ptBrPath },
        { lang: "x-default", path: enPath },
    ];
}

export function getAppAlternates(pathname: string): AlternateLocale[] {
    const normalizedPath = normalizePath(pathname);
    const enPath = normalizedPath.startsWith("/pt-br/")
        ? normalizedPath.replace(/^\/pt-br/, "")
        : normalizedPath;
    const ptBrPath = normalizedPath.startsWith("/pt-br/")
        ? normalizedPath
        : normalizePath(`/pt-br${normalizedPath}`);

    return localizedAlternates(enPath, ptBrPath);
}

export function appStoreUrl(appId?: string): string | undefined {
    if (!appId) {
        return undefined;
    }

    return `https://apps.apple.com/app/${appId}`;
}

// Safari's Smart App Banner. Accepts "id6757385646" or "6757385646".
export function smartAppBannerMeta(appId?: string): { name: string; content: string } | undefined {
    const numericId = appId?.replace(/^id/, "");
    if (!numericId) {
        return undefined;
    }

    return { name: "apple-itunes-app", content: `app-id=${numericId}` };
}

export function personJsonLd(language: SeoLanguage = "en"): Record<string, unknown> {
    const isPortuguese = language === "pt-br";

    return {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Adriano Souza Costa",
        url: siteUrl,
        image: defaultOgImage,
        jobTitle: isPortuguese
            ? "Desenvolvedor iOS/macOS e Entusiasta de IA"
            : "iOS/macOS Developer and AI Enthusiast",
        knowsAbout: [
            "iOS",
            "macOS",
            "Swift",
            "SwiftUI",
            "UIKit",
            "Objective-C",
            "SwiftData",
            "CoreData",
            "Clean Architecture",
            "Codex",
            "Claude",
            "Agents",
            "Skills",
        ],
        sameAs: [
            "https://github.com/didisouzacosta",
            "https://www.linkedin.com/in/adrianosouzacosta",
            "https://x.com/didisouzacosta",
        ],
    };
}

export function websiteJsonLd(language: SeoLanguage = "en"): Record<string, unknown> {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Adriano Souza Costa",
        inLanguage: language === "pt-br" ? "pt-BR" : "en",
        publisher: {
            "@id": `${siteUrl}/#person`,
        },
    };
}

export function profilePageJsonLd(path: string, language: SeoLanguage = "en"): Record<string, unknown> {
    return {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${absoluteUrl(path)}#profile-page`,
        url: absoluteUrl(path),
        inLanguage: language === "pt-br" ? "pt-BR" : "en",
        about: {
            "@id": `${siteUrl}/#person`,
        },
        mainEntity: personJsonLd(language),
    };
}

export function softwareApplicationJsonLd({
    name,
    description,
    path,
    appIcon,
    screenshots,
    appId,
    language,
    applicationCategory,
    featureList,
    keywords,
    sameAs,
    downloadUrl,
    price,
    priceCurrency,
    operatingSystem = "iOS",
}: {
    name: string;
    description: string;
    path: string;
    appIcon: string;
    screenshots: string[];
    appId?: string;
    language: SeoLanguage;
    applicationCategory: string;
    featureList?: string[];
    keywords?: string[];
    sameAs?: string[];
    downloadUrl?: string;
    price?: string;
    priceCurrency?: string;
    operatingSystem?: string;
}): Record<string, unknown> {
    const resolvedDownloadUrl = downloadUrl ?? appStoreUrl(appId);

    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": `${absoluteUrl(path)}#software-application`,
        name,
        description,
        url: absoluteUrl(path),
        image: absoluteAssetUrl(resolveAppAssetUrl(appIcon)),
        ...(screenshots.length > 0 ? {
            screenshot: screenshots.map((screenshot) => absoluteAssetUrl(resolveAppAssetUrl(screenshot))),
        } : {}),
        operatingSystem,
        applicationCategory,
        inLanguage: language === "pt-br" ? "pt-BR" : "en",
        ...(featureList && featureList.length > 0 ? { featureList } : {}),
        ...(keywords && keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
        ...(sameAs && sameAs.length > 0 ? { sameAs } : {}),
        ...(resolvedDownloadUrl ? { downloadUrl: resolvedDownloadUrl } : {}),
        offers: {
            "@type": "Offer",
            price: price ?? "0",
            priceCurrency: priceCurrency ?? "USD",
        },
        author: {
            "@id": `${siteUrl}/#person`,
        },
    };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}
