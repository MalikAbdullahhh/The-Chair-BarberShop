import type { Metadata, Viewport } from "next";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/seo";
import { Manrope, Bodoni_Moda, Barlow_Condensed } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import "./mobile-fixes.css";
import { BookingProvider } from "@/components/providers/BookingProvider";
import { AppChrome } from "@/components/providers/AppChrome";
import { PublicDataProvider } from "@/components/providers/PublicDataProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { AuthModal } from "@/components/auth/AuthModal";

const sans=Manrope({subsets:['latin'],variable:'--font-sans'});const serif=Bodoni_Moda({subsets:['latin'],variable:'--font-serif'});const condensed=Barlow_Condensed({subsets:['latin'],weight:['400','500','600','700'],variable:'--font-condensed'});
export const metadata:Metadata={
  metadataBase:new URL(SITE_URL),
  title:{default:SITE_TITLE,template:'%s — THE CHAIR'},
  description:SITE_DESCRIPTION,
  applicationName:'THE CHAIR',
  authors:[{name:'Abdullah Malik',url:'https://abdullahmalik.work'}],
  creator:'Abdullah Malik',
  publisher:'Fluxwright',
  keywords:['barbershop booking website','barber booking app','barber appointment booking system','Next.js barbershop website','salon booking system source code','barbershop admin dashboard'],
  alternates:{canonical:'/'},
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large'}},
  openGraph:{type:'website',siteName:'THE CHAIR',locale:'en_GB',url:'/',title:SITE_TITLE,description:SITE_DESCRIPTION,images:[{url:'/og-image.jpg',width:1200,height:630,alt:'THE CHAIR barbershop booking website — home page'}]},
  twitter:{card:'summary_large_image',title:SITE_TITLE,description:SITE_DESCRIPTION,images:['/og-image.jpg']},
};
export const viewport:Viewport={themeColor:'#121210'};
export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${condensed.variable}`}>
      <body>
        <AuthProvider>
          <BookingProvider>
            <PublicDataProvider>
              <AppChrome>{children}</AppChrome>
              <AuthModal />
            </PublicDataProvider>
          </BookingProvider>
        </AuthProvider>

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#121210",
              color: "#f5f3ed",
              border: "1px solid #333330",
              borderRadius: "0px",
              fontFamily: "var(--font-condensed)",
              fontSize: "0.82rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
            }
          }}
        />
      </body>
    </html>
  );
}

