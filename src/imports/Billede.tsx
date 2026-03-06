import imgImage92 from "../assets/f6d5ee688d68828315e60adb18ea779faa2a7685.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-[#fbfbfb] w-[584px] whitespace-pre-wrap">
      <p className="font-['Cormorant_Garamond:Regular',sans-serif] leading-[1.3] min-w-full relative shrink-0 text-[12px] uppercase w-[min-content]">About us</p>
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.2] relative shrink-0 text-[61px] w-[592px]">The path to private label</p>
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[25px] w-[min-content]">Over a century, we evolved from a one-man business into a leading European chewing gum company. Following the sale of DANDY and its iconic brands to Cadbury Schweppes in 2002, we shifted our focus to private label. Since then, we have leveraged our expertise to develop successful products for partners worldwide.</p>
    </div>
  );
}

function Link() {
  return (
    <div className="backdrop-blur-[2.5px] bg-white content-stretch flex items-center justify-center pb-[17px] pt-[16px] px-[32px] relative rounded-[6px] shrink-0" data-name="Link">
      <div className="flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-black text-center whitespace-nowrap">
        <p className="leading-[1.2]">Read more</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[44px] items-start relative shrink-0 w-full">
      <Frame />
      <Link />
    </div>
  );
}

function AboutUs() {
  return (
    <div className="absolute backdrop-blur-[1.5px] bg-[rgba(0,0,0,0.3)] content-stretch flex flex-col h-[1102px] items-start justify-center left-[972px] px-[60px] top-0 w-[756px]" data-name="About us">
      <Frame1 />
    </div>
  );
}

export default function Billede() {
  return (
    <div className="relative size-full" data-name="Billede">
      <div className="absolute h-[1102px] left-0 top-0 w-[1728px]" data-name="image 92">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[156.81%] left-[-7.77%] max-w-none top-[0.16%] w-[132.39%]" src={imgImage92} />
        </div>
      </div>
      <AboutUs />
    </div>
  );
}