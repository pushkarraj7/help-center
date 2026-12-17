import ProductTiles from "./ProductTiles";
// import TopicCards from "./TopicCards";

// The cards (names, icons, rows, topics) are written in src/data/helpCards.js
export default function SupportSection() {
  return (
    <section className="px-4 pt-[48px] pb-[80px] sm:px-8 min-[900px]:px-12">
      <div className="mx-auto w-full max-w-[920px]">
        <div className="text-center">
          <h2 className="mb-10 font-['Sora'] text-[clamp(24px,3vw,38px)] font-semibold leading-tight">
            Get help with your <span className="animate-character">Arazen</span>{" "}
            account and features
          </h2>
        </div>

        <ProductTiles />
        {/* <TopicCards /> */}
      </div>
    </section>
  );
}
