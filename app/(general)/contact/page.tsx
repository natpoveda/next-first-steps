import {Metadata} from "next";

export const metadata:Metadata = {
    title:"Contact Page",
    description:"Contact Page description",
    keywords: ['Contact page','Nata','Info','Que interesante Contact']
};

export default function ContactPage(){
    return(
        <>
        <span className="text-7xl">Contact</span>
        </>
    )
}