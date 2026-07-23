import {Metadata} from "next";

export const metadata:Metadata = {
    title:"About Page",
    description:"About Page description",
    keywords: ['About page','Nata','Info','Que interesante']
};

export default function AboutPage(){
    return(
        <>
        <span className="text-7xl">About</span>
        </>
    )
}
