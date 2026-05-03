import { useState } from "react";
import type { UserProfile } from "../../types";
import "./Onboarding.css";

interface Props {
  onComplete: (profile: UserProfile) => void;
}

const TOTAL_STEPS = 8;

type MultiKey = "conditions" | "goals" | "allergies";

function Chip({
  icon,
  label,
  selected,
  onClick,
}: {
  icon: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`ob-chip${selected ? " selected" : ""}`} onClick={onClick} type="button">
      <span className="ob-chip-icon">{icon}</span>
      {label}
    </button>
  );
}

function CardOption({
  icon,
  title,
  desc,
  selected,
  onClick,
}: {
  icon: string;
  title: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`ob-card${selected ? " selected" : ""}`} onClick={onClick} type="button">
      <span className="ob-card-icon">{icon}</span>
      <span className="ob-card-body">
        <span className="ob-card-title">{title}</span>
        <span className="ob-card-desc">{desc}</span>
      </span>
      <span className="ob-card-check">
        <span className="ob-card-check-dot" />
      </span>
    </button>
  );
}

function Stepper({
  label,
  sublabel,
  value,
  unit,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  sublabel: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="ob-stepper-row">
      <div className="ob-stepper-label">
        {label}
        <span>{sublabel}</span>
      </div>
      <div className="ob-stepper-ctrl">
        <button
          className="ob-stepper-btn"
          type="button"
          onClick={() => onChange(Math.max(min, value - step))}
        >
          −
        </button>
        <span className="ob-stepper-val">
          {value}
          {unit}
        </span>
        <button
          className="ob-stepper-btn"
          type="button"
          onClick={() => onChange(Math.min(max, value + step))}
        >
          +
        </button>
      </div>
    </div>
  );
}

const emptyProfile: UserProfile = {
  name: "",
  age: "",
  gender: "",
  diet: "",
  conditions: [],
  activityLevel: "",
  goals: [],
  fastingPractice: "",
  allergies: [],
  sleepHours: "7",
  waterLitres: "2",
  mealsPerDay: "3",
};

export default function Onboarding({ onComplete }: Props) {
  const [screen, setScreen] = useState<"welcome" | "steps" | "done">("welcome");
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>(emptyProfile);

  const set = (key: keyof UserProfile, val: string) =>
    setProfile((p) => ({ ...p, [key]: val }));

  const toggle = (key: MultiKey, val: string) =>
    setProfile((p) => {
      const arr = p[key] as string[];
      return {
        ...p,
        [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val],
      };
    });

  const isSelected = (key: MultiKey, val: string) =>
    (profile[key] as string[]).includes(val);

  const canAdvance = (): boolean => {
    switch (step) {
      case 0:
        return profile.name.trim().length > 0 && profile.age.trim().length > 0 && profile.gender !== "";
      case 1:
        return profile.diet !== "";
      case 2:
        return profile.conditions.length > 0;
      case 3:
        return profile.activityLevel !== "";
      case 4:
        return profile.goals.length > 0;
      case 5:
        return profile.fastingPractice !== "";
      case 6:
        return profile.allergies.length > 0;
      case 7:
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      setScreen("done");
    }
  };

  const handleBack = () => {
    if (step === 0) setScreen("welcome");
    else setStep((s) => s - 1);
  };

  const handleFinish = () => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
    onComplete(profile);
  };

  if (screen === "welcome") {
    return (
      <div className="ob-wrap">
        <div className="ob-welcome">
          <div className="ob-welcome-logo">🌿</div>
          <div className="ob-welcome-title">
            Welcome to <em>ahimsa</em>
          </div>
          <div className="ob-welcome-body">
            Your Jain wellness companion rooted in ahimsa and ayurvedic food rhythm. Let's build
            your personal profile so we can guide you better.
          </div>
          <button className="ob-welcome-btn" onClick={() => setScreen("steps")}>
            Get Started →
          </button>
        </div>
      </div>
    );
  }

  if (screen === "done") {
    return (
      <div className="ob-wrap">
        <div className="ob-done">
          <div className="ob-done-icon">🙏</div>
          <div className="ob-done-title">You're all set, {profile.name.split(" ")[0]}!</div>
          <div className="ob-done-sub">
            Your personalised wellness journey begins now. Ahimsa will tailor your meal plans,
            recipes, and guidance to match your body, values, and goals.
          </div>
          <button className="ob-done-btn" onClick={handleFinish}>
            Enter Ahimsa
          </button>
        </div>
      </div>
    );
  }

  const stepLabels = [
    "About you",
    "Your diet",
    "Health",
    "Activity",
    "Goals",
    "Fasting",
    "Allergies",
    "Daily rhythm",
  ];

  return (
    <div className="ob-wrap">
      <div className="ob-progress">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`ob-progress-dot${i === step ? " active" : i < step ? " done" : ""}`}
          />
        ))}
      </div>

      <div className="ob-scroll">
        <div className="ob-step-label">
          Step {step + 1} of {TOTAL_STEPS} · {stepLabels[step]}
        </div>

        {step === 0 && (
          <>
            <div className="ob-heading">Tell us about yourself</div>
            <div className="ob-sub">This helps us personalise your nutrition and wellness plan.</div>

            <div className="ob-input-group">
              <label className="ob-label">Full name</label>
              <input
                className="ob-input"
                placeholder="e.g. Riya Shah"
                value={profile.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </div>

            <div className="ob-row">
              <div className="ob-input-group">
                <label className="ob-label">Age</label>
                <input
                  className="ob-input"
                  type="number"
                  placeholder="25"
                  value={profile.age}
                  onChange={(e) => set("age", e.target.value)}
                />
              </div>
              <div className="ob-input-group">
                <label className="ob-label">Gender</label>
                <select
                  className="ob-input"
                  value={profile.gender}
                  onChange={(e) => set("gender", e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="nonbinary">Non-binary</option>
                  <option value="prefer-not">Prefer not to say</option>
                </select>
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="ob-heading">What's your dietary practice?</div>
            <div className="ob-sub">We respect all paths. Choose the one closest to yours.</div>

            <div className="ob-cards">
              {[
                {
                  icon: "🕊️",
                  val: "jain",
                  title: "Jain",
                  desc: "No root vegetables, no meat, fish, eggs, or night-harvested produce",
                },
                {
                  icon: "☀️",
                  val: "satvic",
                  title: "Satvic Vegetarian",
                  desc: "Pure sattvic foods — no onion, garlic, processed or tamasic items",
                },
                {
                  icon: "🌱",
                  val: "vegan",
                  title: "Vegan",
                  desc: "No animal products of any kind including dairy and honey",
                },
                {
                  icon: "🥗",
                  val: "vegetarian",
                  title: "Vegetarian",
                  desc: "No meat or fish, dairy and eggs included",
                },
                {
                  icon: "🥛",
                  val: "lacto",
                  title: "Lacto-Vegetarian",
                  desc: "Vegetarian with dairy, no eggs",
                },
              ].map(({ icon, val, title, desc }) => (
                <CardOption
                  key={val}
                  icon={icon}
                  title={title}
                  desc={desc}
                  selected={profile.diet === val}
                  onClick={() => set("diet", val)}
                />
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="ob-heading">Any health conditions?</div>
            <div className="ob-sub">Select all that apply. This helps us suggest suitable meals.</div>

            <div className="ob-chips">
              {[
                { icon: "🩸", val: "diabetes-t1", label: "Diabetes Type 1" },
                { icon: "🩸", val: "diabetes-t2", label: "Diabetes Type 2" },
                { icon: "❤️", val: "hypertension", label: "Hypertension" },
                { icon: "🧠", val: "thyroid", label: "Thyroid" },
                { icon: "🌀", val: "pcos", label: "PCOS / PCOD" },
                { icon: "🫀", val: "cholesterol", label: "High Cholesterol" },
                { icon: "🫁", val: "ibs", label: "IBS / Gut Issues" },
                { icon: "🦴", val: "arthritis", label: "Arthritis" },
                { icon: "🧘", val: "anxiety", label: "Anxiety / Stress" },
                { icon: "✅", val: "none", label: "None" },
              ].map(({ icon, val, label }) => (
                <Chip
                  key={val}
                  icon={icon}
                  label={label}
                  selected={isSelected("conditions", val)}
                  onClick={() => {
                    if (val === "none") {
                      setProfile((p) => ({ ...p, conditions: ["none"] }));
                    } else {
                      const withoutNone = profile.conditions.filter((c) => c !== "none");
                      const updated = withoutNone.includes(val)
                        ? withoutNone.filter((v) => v !== val)
                        : [...withoutNone, val];
                      setProfile((p) => ({ ...p, conditions: updated }));
                    }
                  }}
                />
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="ob-heading">How active are you?</div>
            <div className="ob-sub">Your daily movement shapes your caloric and nutrition needs.</div>

            <div className="ob-cards">
              {[
                {
                  icon: "🪑",
                  val: "sedentary",
                  title: "Sedentary",
                  desc: "Desk job, minimal movement",
                },
                {
                  icon: "🚶",
                  val: "light",
                  title: "Lightly Active",
                  desc: "Light walks, occasional movement",
                },
                {
                  icon: "🏃",
                  val: "moderate",
                  title: "Moderately Active",
                  desc: "Exercise 3–4 days a week",
                },
                {
                  icon: "💪",
                  val: "active",
                  title: "Very Active",
                  desc: "Daily workouts or physical job",
                },
                {
                  icon: "🏋️",
                  val: "athlete",
                  title: "Athlete",
                  desc: "Intense training multiple times a day",
                },
              ].map(({ icon, val, title, desc }) => (
                <CardOption
                  key={val}
                  icon={icon}
                  title={title}
                  desc={desc}
                  selected={profile.activityLevel === val}
                  onClick={() => set("activityLevel", val)}
                />
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="ob-heading">What are your wellness goals?</div>
            <div className="ob-sub">Pick all that resonate with your journey.</div>

            <div className="ob-chips">
              {[
                { icon: "⚖️", val: "lose-weight", label: "Lose weight" },
                { icon: "📈", val: "gain-weight", label: "Gain weight" },
                { icon: "🎯", val: "maintain", label: "Maintain weight" },
                { icon: "💪", val: "muscle", label: "Build muscle" },
                { icon: "⚡", val: "energy", label: "Boost energy" },
                { icon: "🧘", val: "spiritual", label: "Spiritual balance" },
                { icon: "🩺", val: "manage-condition", label: "Manage condition" },
                { icon: "😴", val: "better-sleep", label: "Better sleep" },
                { icon: "🌿", val: "detox", label: "Detox & cleanse" },
                { icon: "🧠", val: "focus", label: "Mental clarity" },
              ].map(({ icon, val, label }) => (
                <Chip
                  key={val}
                  icon={icon}
                  label={label}
                  selected={isSelected("goals", val)}
                  onClick={() => toggle("goals", val)}
                />
              ))}
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <div className="ob-heading">Do you follow fasting practices?</div>
            <div className="ob-sub">
              We'll plan your meals around your spiritual and fasting rhythms.
            </div>

            <div className="ob-cards">
              {[
                {
                  icon: "🌙",
                  val: "ekadashi",
                  title: "Ekadashi",
                  desc: "Fast on the 11th day of each lunar fortnight",
                },
                {
                  icon: "🙏",
                  val: "paryushan",
                  title: "Paryushan",
                  desc: "Annual Jain festival of fasting and reflection",
                },
                {
                  icon: "📅",
                  val: "weekly",
                  title: "Weekly fast",
                  desc: "One or more fixed days per week",
                },
                {
                  icon: "🌅",
                  val: "intermittent",
                  title: "Intermittent fasting",
                  desc: "Time-restricted eating window",
                },
                {
                  icon: "🍂",
                  val: "seasonal",
                  title: "Seasonal fasting",
                  desc: "Fasting during specific festivals or seasons",
                },
                {
                  icon: "✨",
                  val: "none",
                  title: "No fasting",
                  desc: "I don't follow a fasting practice currently",
                },
              ].map(({ icon, val, title, desc }) => (
                <CardOption
                  key={val}
                  icon={icon}
                  title={title}
                  desc={desc}
                  selected={profile.fastingPractice === val}
                  onClick={() => set("fastingPractice", val)}
                />
              ))}
            </div>
          </>
        )}

        {step === 6 && (
          <>
            <div className="ob-heading">Any food allergies or intolerances?</div>
            <div className="ob-sub">We'll ensure your plan is completely safe for you.</div>

            <div className="ob-chips">
              {[
                { icon: "🌾", val: "gluten", label: "Gluten" },
                { icon: "🥜", val: "nuts", label: "Tree nuts" },
                { icon: "🥜", val: "peanuts", label: "Peanuts" },
                { icon: "🥛", val: "dairy", label: "Dairy / Lactose" },
                { icon: "🫘", val: "soy", label: "Soy" },
                { icon: "🌽", val: "corn", label: "Corn" },
                { icon: "🍬", val: "sugar", label: "Refined sugar" },
                { icon: "✅", val: "none", label: "No allergies" },
              ].map(({ icon, val, label }) => (
                <Chip
                  key={val}
                  icon={icon}
                  label={label}
                  selected={isSelected("allergies", val)}
                  onClick={() => {
                    if (val === "none") {
                      setProfile((p) => ({ ...p, allergies: ["none"] }));
                    } else {
                      const withoutNone = profile.allergies.filter((a) => a !== "none");
                      const updated = withoutNone.includes(val)
                        ? withoutNone.filter((v) => v !== val)
                        : [...withoutNone, val];
                      setProfile((p) => ({ ...p, allergies: updated }));
                    }
                  }}
                />
              ))}
            </div>
          </>
        )}

        {step === 7 && (
          <>
            <div className="ob-heading">Your daily rhythm</div>
            <div className="ob-sub">
              Help us understand your daily habits for better recommendations.
            </div>

            <Stepper
              label="Meals per day"
              sublabel="How many times do you eat?"
              value={Number(profile.mealsPerDay)}
              unit=""
              min={2}
              max={6}
              step={1}
              onChange={(v) => set("mealsPerDay", String(v))}
            />
            <Stepper
              label="Daily water intake"
              sublabel="Target in litres"
              value={Number(profile.waterLitres)}
              unit="L"
              min={1}
              max={5}
              step={0.5}
              onChange={(v) => set("waterLitres", String(v))}
            />
            <Stepper
              label="Sleep target"
              sublabel="Hours per night"
              value={Number(profile.sleepHours)}
              unit="h"
              min={4}
              max={10}
              step={0.5}
              onChange={(v) => set("sleepHours", String(v))}
            />
          </>
        )}
      </div>

      <div className="ob-footer">
        <button className="ob-back-btn" onClick={handleBack} type="button">
          ← Back
        </button>
        <button
          className="ob-next-btn"
          onClick={handleNext}
          disabled={!canAdvance()}
          type="button"
        >
          {step === TOTAL_STEPS - 1 ? "Complete →" : "Continue →"}
        </button>
      </div>
    </div>
  );
}
