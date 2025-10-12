import { NextResponse } from "next/server"
import { match } from "@formatjs/intl-localematcher"
import Negotiator from "negotiator"

// ✅ Only support Arabic & English
const locales = ["ar", "en"]
const defaultLocale = "ar"

// Detect the best language from the request headers
function getLocale(request) {
  const headers = { "accept-language": request.headers.get("accept-language") || "" }
  const languages = new Negotiator({ headers }).languages()
  return match(languages, locales, defaultLocale)
}

export function middleware(request) {
  const { pathname } = request.nextUrl

  // Check if URL already starts with a supported locale (/ar or /en)
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )
  if (pathnameHasLocale) return // ✅ Already localized → continue

  // Redirect if there's no locale
  const locale = getLocale(request)
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip internal Next.js paths like /_next
    "/((?!_next).*)",
  ],
}
