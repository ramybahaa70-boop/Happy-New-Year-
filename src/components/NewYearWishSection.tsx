export function NewYearWishSection() {
  return (
    <section id="wish" className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="text-center">
        <p className="text-xs tracking-[0.2em] text-[#e6ad3a]/90 uppercase">For 2027 &amp; Always</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-balance text-3xl font-semibold leading-tight text-[#faf4e8] sm:text-5xl">
          My wish in the new year is to have a child with you
        </h2>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[340px] sm:max-w-[380px]">
        <div className="overflow-hidden rounded-2xl border border-[#f2a2b3]/28 bg-[#231016] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#14080c]">
            <video
              src="/assets/aistudio/new_year_wish_silent.mp4"
              poster="/assets/aistudio/poster_new_year_wish.jpg"
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              aria-label="My wish in the new year is to have a child with you"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
