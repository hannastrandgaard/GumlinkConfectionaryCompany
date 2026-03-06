import imgImage149 from "../assets/3ebffe27a3580c6ad3a773aecfadbdc7b799f4cf.png";
import imgImage161 from "../assets/03394ca443067e07a94f5329ba062c11fff81eb8.png";
import imgImage186 from "../assets/70960af03ac5009f39884d7db3bcfbc575ca4832.png";

export default function HeroVariant({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#f4ede6] h-[1011px] relative w-[1728px]"} data-name="Hero/Variant3">
      <div className="absolute content-stretch flex flex-col gap-[28px] items-start left-0 px-[60px] top-[390.67px] w-[793px]">
        <div className="content-stretch flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] items-start leading-[1.2] not-italic relative shrink-0 text-black w-[801px] whitespace-pre-wrap">
          <p className="relative shrink-0 text-[90px] w-[968px]">Full-line range of chewing gum, mints and candy</p>
          <p className="relative shrink-0 text-[31px] w-[633px]">A century of gum expertise. Built for modern retail.</p>
        </div>
        <div className="backdrop-blur-[2.5px] bg-[#1a2034] content-stretch flex items-center justify-center pb-[17px] pt-[16px] px-[32px] relative rounded-[6px] shrink-0" data-name="About costumaziation">
          <div className="flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fafaf7] text-[20px] text-center whitespace-nowrap">
            <p className="leading-[1.2]">Explore our capabilities</p>
          </div>
        </div>
      </div>
      <div className="absolute h-[690px] left-[calc(33.33%+98px)] top-[635px] w-[514px]" data-name="image 149">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[110.75%] left-[-24.3%] max-w-none top-[-10.75%] w-[148.61%]" src={imgImage149} />
        </div>
      </div>
      <div className="absolute flex h-[408px] items-center justify-center left-[calc(58.33%-25px)] top-0 w-[467px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[408px] relative w-[467px]" data-name="image 161">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[104.81%] left-0 max-w-none top-[-4.81%] w-[106.31%]" src={imgImage161} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[750.882px] items-center justify-center left-[calc(66.67%+33px)] top-[269px] w-[667.621px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[25.34deg]">
          <div className="h-[620.062px] relative w-[445.034px]" data-name="image 186">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[113.29%] left-0 max-w-none top-0 w-[106.02%]" src={imgImage186} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}