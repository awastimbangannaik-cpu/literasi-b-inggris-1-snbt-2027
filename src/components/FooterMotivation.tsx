import { getMotivationForSlide } from '../data/motivations';

interface FooterMotivationProps {
  slideIndex: number;
}

export function FooterMotivation({ slideIndex }: FooterMotivationProps) {
  const { footer } = getMotivationForSlide(slideIndex);

  return (
    <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 lg:px-8 py-4 mt-8">
      <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
        <p className="font-medium text-slate-700 text-center sm:text-left">
          “{footer}”
        </p>
        <p className="text-slate-500 whitespace-nowrap shrink-0">
          LITERASI DALAM BAHASA INGGRIS GACOR MISTER JONAS 1 · SNBT 2027
        </p>
      </div>
    </footer>
  );
}
