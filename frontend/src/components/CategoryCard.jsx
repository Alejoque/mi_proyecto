import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import * as Icons from "lucide-react";
import { resolveImageUrl } from "@/App";

const CategoryCard = ({ category, index = 0 }) => {
  const Icon = Icons[category.icon] || Icons.Box;
  return (
    <Link
      to={`/tienda/${category.slug}`}
      data-testid={`category-card-${category.slug}`}
      className="group relative bg-white border border-slate-200 hover:border-emerald-600 transition-all duration-300 overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={resolveImageUrl(category.image_url)}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-900/20 to-transparent" />
        <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur flex items-center justify-center">
          <Icon className="w-5 h-5 text-emerald-700" strokeWidth={2} />
        </div>
        <div className="absolute top-4 right-4 text-white/70 font-mono text-xs tracking-widest">
          0{index + 1}
        </div>
      </div>
      <div className="p-5 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight">
            {category.name}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{category.description}</p>
        </div>
        <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-700 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
      </div>
    </Link>
  );
};

export default CategoryCard;
