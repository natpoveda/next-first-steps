import {Metadata} from "next";

export const metadata:Metadata = {
    title:"Pricing Page",
    description:"Pricing Page description",
    keywords: ['Pricing page','Nata','Info','Que interesante Pricing Page']
};

export default function PricingPage(){
    return(
        <>
        <span className="text-7xl">Pricing</span>
        </>
    )
}