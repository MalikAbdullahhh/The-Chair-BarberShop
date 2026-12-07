import type {Metadata} from "next";
import {HomeExperience} from "@/components/site/HomeExperience";
import {homeJsonLd} from "@/lib/seo";

export const metadata:Metadata={alternates:{canonical:"/"}};

export default function Home(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(homeJsonLd()).replace(/</g,"\\u003c")}}/>
    <HomeExperience/>
  </>;
}
