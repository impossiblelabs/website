import { useEffect, useRef, useState } from "react";
import { Apple, ChevronLeft, ChevronRight, Github, Play } from "lucide-react";
import { Pill } from "@/components/Pill";
import { SectionHeading } from "@/components/SectionHeading";
import type { Project } from "@/data/projects";

interface ProductsProps {
  items: Project[];
  onSelect: (project: Project) => void;
}

export function Products({ items, onSelect }: ProductsProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // The arrows show only while the row has more cards than fit
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const update = () => {
      const max = row.scrollWidth - row.clientWidth;
      setCanPrev(row.scrollLeft > 1);
      setCanNext(row.scrollLeft < max - 1);
    };

    update();
    row.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [items.length]);

  const step = (direction: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild;
    if (!row || !card) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: calm ? "auto" : "smooth",
    });
  };

  return (
    <section id="products" className="scroll-mt-16 md:scroll-mt-[72px] border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-20">
        <SectionHeading
          title="Products"
          blurb="Shipped, and in people’s hands"
        />
        {/* One row that scrolls sideways: three cards on a desktop, two on a tablet, one and a peek of the next on a phone.
            Below md the row runs to the screen edges, so the peek is cut by the screen and not by the gutter */}
        <div
          ref={rowRef}
          id="products-row"
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((project) => (
            <ProductCard
              key={project.title}
              project={project}
              onSelect={onSelect}
            />
          ))}
        </div>

        {(canPrev || canNext) && (
          <div className="mt-6 flex justify-end gap-2">
            <RowButton label="Previous products" enabled={canPrev} onClick={() => step(-1)}>
              <ChevronLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            </RowButton>
            <RowButton label="Next products" enabled={canNext} onClick={() => step(1)}>
              <ChevronRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </RowButton>
          </div>
        )}
      </div>
    </section>
  );
}

/** Round arrow under the row. It stays focusable at the end of the row, so the keyboard doesn't lose its place */
function RowButton({
  label,
  enabled,
  onClick,
  children,
}: {
  label: string;
  enabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls="products-row"
      aria-disabled={!enabled}
      onClick={enabled ? onClick : undefined}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-ink-3 md:h-9 md:w-9 aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}

function ProductCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[20px] border border-paper/8 bg-ink-2 transition-colors hover:border-paper/25 w-[86%] shrink-0 snap-start sm:w-[calc((100%_-_1.5rem)_/_2)] md:w-[calc((100%_-_3rem)_/_3)]">
      <div
        className="flex h-[236px] items-center justify-center overflow-hidden p-6"
        style={{ background: project.background }}
      >
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        {project.tags && (
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-paper/15 px-2.5 py-0.5 text-xs font-medium text-mist"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <h3 className="font-display text-[19px] font-semibold tracking-tight">
          {/* Stretched over the whole card; the links below sit above it */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="cursor-pointer text-left decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:underline focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>

        <p className="text-[15px] leading-relaxed text-mist">
          {project.description}
        </p>

        <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-2">
          {project.website && (
            <Pill href={project.website} primary target="_blank" rel="noopener noreferrer">
              Website
            </Pill>
          )}
          {/* Icon buttons keep every card on one row; the popup spells them out */}
          {project.appStore && (
            <IconPill href={project.appStore} label="App Store">
              <Apple className="h-[18px] w-[18px]" aria-hidden="true" />
            </IconPill>
          )}
          {project.googlePlay && (
            <IconPill href={project.googlePlay} label="Google Play">
              <Play className="h-[17px] w-[17px]" aria-hidden="true" />
            </IconPill>
          )}
          {project.github && (
            <IconPill href={project.github} label="GitHub">
              <Github className="h-[18px] w-[18px]" aria-hidden="true" />
            </IconPill>
          )}
        </div>
      </div>
    </article>
  );
}

function IconPill({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Pill
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="w-11 justify-center px-0 md:w-9 md:px-0"
    >
      {children}
    </Pill>
  );
}
