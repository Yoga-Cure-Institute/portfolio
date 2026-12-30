import type { Metadata } from "next";
import Image from "next/image";
import { FiCompass, FiUsers, FiActivity, FiSun } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Learn how Yoga Cure Institute carries therapeutic yoga, authentic teaching and individual care forward from its Kolkata lineage.",
};

const principles = [
  {
    icon: FiCompass,
    title: "ANCIENT WISDOM",
    text: "Rooted in India's timeless yogic tradition",
  },
  {
    icon: FiUsers,
    title: "AUTHENTIC TEACHERS",
    text: "Guided by realized souls and their lineage",
  },
  {
    icon: FiActivity,
    title: "INDIVIDUAL CARE",
    text: "Tailor-made Yoga therapy for every individual",
  },
  {
    icon: FiSun,
    title: "LASTING IMPACT",
    text: "A healthier, more conscious world",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-(--paper) text-(--ink)">
      {/* HERO */}
      <section className="relative min-h-[560px] overflow-hidden bg-[#161616] text-white sm:h-[360px] lg:h-[390px]">
        <Image
          src="/images/about/about-hero.png"
          alt="Yoga practice in a traditional setting"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        <div className="relative mx-auto flex h-full w-[calc(100%-32px)] max-w-[1400px] items-center sm:w-[calc(100%-48px)] lg:w-[calc(100%-72px)]">
          <div className="max-w-[520px] pt-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-4 bg-(--orange)" />

              <span className="text-16px] font-bold uppercase tracking-[0.22em] text-(--orange)">
                Our Work
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.8rem,8vw,6rem)] font-normal leading-[0.9] tracking-[-0.025em]">
              Healing Through
              <br />
              an Eternal Science
            </h1>

            <p className="mt-5 leading-relaxed text-white/65">
              A legacy of Yoga. A commitment to humanity.
            </p>
          </div>

          {/* Right vertical statement */}
          <div className="absolute right-0 bottom-15 hidden lg:block">
            <div className="flex items-start gap-3">
              <p className="text-16px] font-medium uppercase leading-[1.8] tracking-[0.22em] text-white/65">
                Tradition
                <br />
                Practice
                <br />
                Compassion
                <br />
                Continuity
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-[1400px] py-14 sm:py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1400px]">
          {/* Section label */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-5 w-[2px] bg-(--orange)" />

            <span className="text-16px] font-bold uppercase tracking-[0.22em] text-(--orange)">
              About Us
            </span>
          </div>

          {/* Editorial content */}
          <div className="grid gap-10 lg:grid-cols-[1fr_410px] lg:gap-64 xl:grid-cols-2">
            {/* Text */}
            <div className="max-w-[700px]">
              <h2 className="font-display text-[clamp(2.3rem,4vw,3.7rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                A brain child of
                <br className="hidden sm:block" />
                <span className="text-[#f54900] text-7xl">Buddha Bose</span>
              </h2>

              <div className="mt-7 max-w-[650px] space-y-5 text-16px] leading-[1.75] text-(--ink) sm:text-[16px]">
                <p>
                  From ancient times, India has enunciated that All life revolve
                  around the practice of Yoga. Over generations saints from this
                  great land have imparted the knowledge of Yoga in various
                  forms. The idea of developing a methodology for cure using
                  Yoga was started by Yogi Guru Buddha Bose under the tutelage
                  of his Guru, Sri Kuvalayananda Swami.
                </p>

                <p>
                  Buddha Bose formed the Yoga Cure Institute in 1937 and it runs
                  today based on his ideals and methods by Mr. Avrakesh De. He
                  believed only those persons who have mastered the techniques
                  of Hatha Yoga and have advanced to a certain stage in
                  self-realization are capable of properly imparting this
                  training, which needs to be tailor-made to each and every
                  individual.
                </p>
                <p>
                  His daughter, Mrs. Rooma De (Nee Bose) had been looking after
                  the Institute along with him since late 1960s and finally took
                  her father&apos;s place in 1984. <br />
                  Since then Rooma De along with her husband Mr. Shib Nath De
                  had been looking after the Institute based on a vision for
                  healthier humanity.
                </p>
                <p>
                  And now the torch has been passed on to the next generation,
                  Mr. Avrakesh De, who is carrying forward the legacy of Yoga
                  Cure Institute with the same passion and dedication.
                </p>
              </div>
            </div>

            {/* Portrait */}
            <div className="flex items-center">
              <div className="bg-[#C3A77F] px-6">
                <div className="relative aspect-[0.82/1] w-[260px] overflow-hidden sm:w-[300px] lg:w-[460px]">
                  <Image
                    src="/images/heritage/buddha_bose.jpg"
                    alt="Portrait representing the heritage of Yoga"
                    fill
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 350px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Principles */}
          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-(--gold)/20 text-(--brown)">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3 className="text-16px] font-bold uppercase tracking-[0.12em] text-[#292725]">
                      {item.title}
                    </h3>

                    <p className="mt-1 max-w-[200px] text-16px] leading-[1.45] text-[#6A655F]">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
