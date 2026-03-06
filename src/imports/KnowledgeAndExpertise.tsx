function Frame() {
  return (
    <div className="content-stretch flex flex-col font-['Cormorant_Garamond:Medium',sans-serif] gap-[24px] items-start leading-[1.2] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[13px] text-black w-full">KNOWLEDGE AND EXPERTISE</p>
      <p className="relative shrink-0 text-[#1e1f22] text-[61px] w-full">New ideas, new products and new ways of doing things</p>
      <p className="relative shrink-0 text-[20px] text-black w-full">We aim to inspire you with new ideas, new products, new concepts and new ways of doing things, all based on our knowledge of the market and the consumers. Our objective is to help strengthen your performance and position in the market.</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[calc(8.33%+56px)] top-[203px] w-[494px]">
      <Frame />
    </div>
  );
}

export default function KnowledgeAndExpertise() {
  return (
    <div className="relative size-full" data-name="Knowledge and expertise">
      <div className="absolute aspect-[1848/816] left-0 right-0 top-0" data-name="Skærmoptagelse 2026-01-27 kl. 13.47.22 1">
        <div className="absolute inset-0 overflow-hidden">
          <video autoPlay className="absolute h-[127.57%] left-0 max-w-none top-[-22.39%] w-full" controlsList="nodownload" loop playsInline>
            <source src="/_videos/v1/3c6768eb2843d5e88e1518987d1c005c90e67c22" />
          </video>
        </div>
      </div>
      <Frame1 />
    </div>
  );
}