import imgObject from "../assets/03e99a07ad44137a665bd932c0e9d8e02e58a7d7.png";
import imgImage188 from "../assets/70960af03ac5009f39884d7db3bcfbc575ca4832.png";
import imgImage187 from "../assets/Rulle.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] gap-[24px] items-start leading-[1.2] not-italic relative shrink-0 w-[711px] whitespace-pre-wrap">
      <p className="min-w-full relative shrink-0 text-[13px] text-black w-[min-content]">CUSTUMAZISATION</p>
      <p className="relative shrink-0 text-[#1a2034] text-[61px] w-[716px]">Get your own unique product</p>
      <p className="min-w-full relative shrink-0 text-[20px] text-black w-[min-content]">{`We go beyond standard products, delivering tailor-made solutions through advanced R&D, market insight, packaging design, and regulatory expertise.`}</p>
    </div>
  );
}

function AboutCostumaziation() {
  return (
    <div className="backdrop-blur-[2.5px] bg-[#1a2034] content-stretch flex items-center justify-center pb-[17px] pt-[16px] px-[32px] relative rounded-[6px] shrink-0" data-name="About costumaziation">
      <div className="flex flex-col font-['Cormorant_Garamond:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fbfbfb] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[1.2]">Contact us</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[44px] h-[277px] items-start relative shrink-0 w-[684px]">
      <Frame />
      <AboutCostumaziation />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Frame1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame3 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[688px] relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[10px] items-start px-[60px] py-[150px] relative size-full">
        <Frame2 />
        <div className="absolute h-[409px] left-[calc(66.67%-13.67px)] top-[-104px] w-[419px]" data-name="Object">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[0.31%] max-w-none top-0 w-[99.69%]" src={imgObject} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] gap-[24px] items-start leading-[1.2] not-italic relative shrink-0 w-[614px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[13px] text-black w-full">{`CAREERS & OPPORTUNITIES`}</p>
      <p className="relative shrink-0 text-[#1a2034] text-[61px] w-full">Be a part of Gumlink Confectionery Company</p>
      <p className="relative shrink-0 text-[20px] text-black w-full">{`We are regularly on the lookout for new talented colleagues who can contribute to the success of Gumlink Confectionery Company. `}</p>
    </div>
  );
}

function AboutCostumaziation1() {
  return (
    <div className="backdrop-blur-[2.5px] bg-[#1a2034] content-stretch flex items-center justify-center pb-[17px] pt-[16px] px-[32px] relative rounded-[6px] shrink-0" data-name="About costumaziation">
      <div className="flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fbfbfb] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[1.2]">See current job openings</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[37px] items-start justify-end relative shrink-0 w-[834px]">
      <Frame4 />
      <AboutCostumaziation1 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col h-[996px] items-end justify-center relative shrink-0 w-[1738px]">
      <Frame7 />
    </div>
  );
}

export default function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full">
      <Frame5 />
      <Frame6 />
      <div className="absolute flex h-[1108.193px] items-center justify-center left-[787px] top-[1078px] w-[1067.088px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.5deg]">
          <div className="h-[924.382px] relative w-[620.876px]" data-name="image 188">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage188} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[48px] size-[887.524px] top-[357px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-[9.03deg]">
          <div className="relative size-[775.473px]" data-name="image 187">
            <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
              <img alt="" className="h-full w-full object-contain" src={imgImage187} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}