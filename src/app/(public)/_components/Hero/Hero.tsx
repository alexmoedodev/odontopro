//React
import Image from "next/image"

//Import ImageHero
import ImageHero from "@/public/ImageHero.png"
import { ButtonLink } from "@/src/components/ux/ButtonLink"


export const Hero = () => {
    return(
       <section className="w-full px-6 pt-28 md:pt-18">
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto gap-2">

            {/* Card Saudation */}
            <div className=" flex flex-col py-6 px-4 gap-2 justify-center">
               <h1 className="text-4xl font-bold mb-6 text-gray-800">Bem Vindo!</h1>
               <p className="text-gray-500 text-[20px] mb-4">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis ipsam voluptas minima at voluptatibus est, ratione dignissimos officiis nam quia incidunt ad quidem tenetur pariatur impedit quas dolorem. Eligendi, fugit.
              </p> 
              <div>
                <ButtonLink variant="default" href="#" title="Click e saiba mais" className="w-fit">
                    Saiba Mais
                </ButtonLink>
              </div>
            </div>


            {/* Image Hero */}
            <div className="hidden md:block relative  w-auto h-[600px]">
                <Image
                src={ImageHero}
                alt="Imagem Ilustrativa do medico da saude bocal"
                fill
                quality={75}
                priority
                className="object-contain"
                
                />
            </div>
        </div>

       </section>
    )
}