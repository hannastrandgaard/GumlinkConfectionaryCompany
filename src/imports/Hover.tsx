import imgImage178 from "../assets/gum.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-center mb-[-11px] relative shrink-0 w-[319px]">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[61px] text-black w-full whitespace-pre-wrap">GUM</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[11px] relative shrink-0 w-[294px]">
      <Frame />
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[#a39f9f] text-[61px] w-[min-content] whitespace-pre-wrap">CANDY</p>
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] text-[61px] text-black w-[min-content] whitespace-pre-wrap">
        <span className="leading-[1.2] text-[#a39f9f]">MINT</span>
        <span className="leading-[1.2]">{` `}</span>
      </p>
    </div>
  );
}

export default function Hover() {
  return (
    <div className="content-stretch flex gap-[173px] items-center relative size-full" data-name="Hover">
      <Frame1 />
      <div className="h-[343px] relative shrink-0 w-[376px]" data-name="image 178">
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
          <img alt="" className="h-full w-full object-contain" src={imgImage178} />
        </div>
      </div>
    </div>
  );
}