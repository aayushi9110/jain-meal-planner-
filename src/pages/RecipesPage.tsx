import SectionCard from "../components/SectionCard/SectionCard";
import SimpleListCard from "../components/SimpleListCard/SimpleListCard";
import type { Recipe } from "../types";

interface RecipesPageProps {
  recipes: Recipe[];
}

const RECIPES_PAGE_STYLES = `
  .hero {
    background: linear-gradient(135deg, #ede1ca, #e0cfb0);
    border-radius: 24px;
    padding: 18px;
    border: 1px solid var(--line);
  }

  .hero p:first-child {
    font-family: "Open Sans", sans-serif;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--ink-soft);
  }

  .hero h1 {
    margin-top: 8px;
    font-family: "Open Sans", sans-serif;
    font-size: 37px;
    line-height: 0.95;
  }

  .hero h1 em {
    color: var(--saffron-deep);
    font-style: italic;
  }

  .hero h1 + p {
    margin-top: 10px;
    font-size: 17px;
    color: var(--ink-soft);
  }

  .hero-small h1 {
    font-size: 32px;
  }

  .recipe-card {
    border: 1px solid var(--line);
    background: var(--cream);
    border-radius: 14px;
    padding: 10px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  }

  .recipe-icon {
    font-size: 26px;
    margin-right: 10px;
  }

  .recipe-card p {
    color: var(--ink-soft);
    font-size: 13px;
  }
`;

function RecipesPage({ recipes }: RecipesPageProps) {
  return (
    <>
      <style>{RECIPES_PAGE_STYLES}</style>
      <div className="page">
        <section className="hero hero-small">
          <p>Page 04</p>
          <h1>
            Jain <em>recipes</em>
          </h1>
          <p>Seasonal, satvic and easy-to-cook recipe ideas.</p>
        </section>

        <SectionCard title="Suggested today" subtitle="Pitta balancing">
          <SimpleListCard
            items={recipes}
            renderItem={(recipe) => (
              <article key={recipe.id} className="recipe-card">
                <div className="recipe-icon">{recipe.icon}</div>
                <div>
                  <h4>{recipe.name}</h4>
                  <p>{recipe.meta}</p>
                </div>
              </article>
            )}
          />
        </SectionCard>
      </div>
    </>
  );
}

export default RecipesPage;
