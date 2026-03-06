import imgImage164 from "../assets/striped_candy.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-center mb-[-11px] relative shrink-0 w-[319px]">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#a39f9f] text-[61px] w-full whitespace-pre-wrap">GUM</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[11px] relative shrink-0 w-[294px]">
      <Frame />
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[61px] text-black w-[min-content] whitespace-pre-wrap">CANDY</p>
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[0px] text-[61px] text-black w-[min-content] whitespace-pre-wrap">
        <span className="leading-[1.2] text-[#a39f9f]">MINT</span>
        <span className="leading-[1.2]">{` `}</span>
      </p>
    </div>
  );
}

function Hover() {
  return (
    <div className="content-stretch flex gap-[173px] items-center relative shrink-0" data-name="Hover">
      <Frame1 />
      <div className="h-[343px] relative shrink-0 w-[376px]" data-name="image 164">
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
          <img alt="" className="h-full w-full object-contain" src={imgImage164} />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[210px] relative shrink-0 w-[174px]">
      <div className="absolute inset-[-1.43%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 174 213">
          <g id="Frame 336">
            <line id="Line 1" stroke="var(--stroke-0, #BFBFBF)" strokeWidth="3" x1="2.59241e-06" x2="174" y1="1.5" y2="1.50002" />
            <line id="Line 4" stroke="var(--stroke-0, #BFBFBF)" strokeWidth="3" x1="26" x2="174" y1="106.5" y2="106.5" />
            <line id="Line 5" stroke="var(--stroke-0, #BFBFBF)" strokeWidth="3" x1="8.74416e-09" x2="174" y1="211.5" y2="211.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] gap-[71px] items-start leading-[1.2] not-italic relative shrink-0 text-[31px] text-black w-[294px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full">100+ års ekpertise</p>
      <p className="relative shrink-0 w-full">Fra idé til hylde</p>
      <p className="relative shrink-0 text-center w-full">End to end private label</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[41px] items-center relative shrink-0">
      <Frame3 />
      <Frame2 />
    </div>
  );
}

export default function Produkter() {
  return (
    <div className="bg-[#f4ede6] content-stretch flex gap-[52px] items-center justify-center relative size-full" data-name="Produkter">
      <Hover />
      <Frame4 />
    </div>
  );
}