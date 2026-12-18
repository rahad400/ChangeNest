import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, MapPin, Sprout, UsersRound, type LucideIcon } from "lucide-react";
import storyPortrait from "@/app/assets/home/story-1.jpg";
import { SectionHeading } from "./ui";

type Reason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

// Fake testimonial er bodole honest community section — manush keno join kore.
const reasons: Reason[] = [
  {
    title: "Start with one afternoon",
    description:
      "Most events need friendly people, not specialists. Show up, be kind, and help where you can.",
    icon: Sprout,
  },
  {
    title: "Meet your neighbours",
    description:
      "Volunteering is the easiest way to know the people who live around you and care about the same places.",
    icon: UsersRound,
  },
  {
    title: "See change you made",
    description:
      "A cleaner park, a packed food kit, a child reading with confidence — small actions you can point to.",
    icon: HeartHandshake,
  },
];

const CommunityStories = () => {
  return (
    <section aria-labelledby="stories-heading" className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="stories-heading"
          eyebrow="Stories from volunteers"
          title={
            <>
              Real People.{" "}
              <span className="italic text-leaf dark:text-moss">
                Real Change.
              </span>
            </>
          }
          description="ChangeNest is built by ordinary people giving a few hours at a time. Here is why they keep coming back."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div className="relative min-h-72 overflow-hidden rounded-[2rem] shadow-lg shadow-forest/10">
            <Image
              src={storyPortrait}
              alt="A ChangeNest volunteer smiling during a community event."
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-3.5 py-1.5 text-xs font-bold text-forest shadow backdrop-blur dark:text-moss">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-leaf" />
              Community events across Bangladesh
            </span>
          </div>

          <ul className="grid gap-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.title}
                  className="flex gap-4 rounded-[1.5rem] border border-line bg-surface p-6 shadow-sm shadow-forest/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-forest/10 motion-reduce:transform-none"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-moss/15 text-leaf dark:text-moss">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-serif text-xl text-ink">
                      {reason.title}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-stone">
                      {reason.description}
                    </span>
                  </span>
                </li>
              );
            })}

            <li>
              <Link
                href="/sign-up"
                className="group inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-leaf dark:text-moss"
              >
                Become a volunteer
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CommunityStories;
