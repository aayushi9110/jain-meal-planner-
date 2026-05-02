import SectionCard from "../components/SectionCard/SectionCard";

const PROFILE_PAGE_STYLES = `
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

  .profile-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .profile-grid div {
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 10px;
    background: var(--cream);
  }

  .profile-grid span {
    display: block;
    font-family: "Open Sans", sans-serif;
    font-size: 9px;
    text-transform: uppercase;
    color: var(--ink-soft);
  }

  .profile-grid strong {
    font-family: "Open Sans", sans-serif;
    font-size: 16px;
  }
`;

function ProfilePage() {
  return (
    <>
      <style>{PROFILE_PAGE_STYLES}</style>
      <div className="page">
        <section className="hero hero-small">
          <p>Page 05</p>
          <h1>
            My <em>profile</em>
          </h1>
          <p>Personal preferences can drive reusable meal recommendations.</p>
        </section>

        <SectionCard title="Ayurvedic profile" subtitle="Editable form-ready section">
          <div className="profile-grid">
            <div>
              <span>Prakriti</span>
              <strong>Pitta-Vata</strong>
            </div>
            <div>
              <span>Preferred meal window</span>
              <strong>7:30 am - 6:30 pm</strong>
            </div>
            <div>
              <span>Diet rule</span>
              <strong>Strict Jain satvic</strong>
            </div>
            <div>
              <span>Current streak</span>
              <strong>12 days</strong>
            </div>
          </div>
        </SectionCard>
      </div>
    </>
  );
}

export default ProfilePage;
