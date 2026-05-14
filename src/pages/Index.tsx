import { useState } from "react";
import Icon from "@/components/ui/icon";

type Tab = "hub" | "characters" | "ideas" | "scenes" | "timeline";

const INITIAL_WORD_GOAL = 80000;

const initialState = {
  bookTitle: "Untitled Novel",
  bookGenre: "Literary Fiction",
  wordCount: 23450,
  wordGoal: INITIAL_WORD_GOAL,
  writingSessions: [
    { date: "May 14", words: 1200 },
    { date: "May 13", words: 800 },
    { date: "May 12", words: 2100 },
    { date: "May 11", words: 450 },
    { date: "May 10", words: 1800 },
    { date: "May 9", words: 950 },
    { date: "May 8", words: 600 },
  ],
  characters: [
    {
      id: 1,
      name: "Elara Voss",
      role: "Protagonist",
      age: "28",
      description: "A cartographer who can draw maps of places she's never visited — including the future.",
      traits: ["Curious", "Guarded", "Perceptive"],
      color: "warm",
      relationships: ["Kael — complicated love", "Maren — best friend turned rival"],
    },
    {
      id: 2,
      name: "Kael Orin",
      role: "Love Interest",
      age: "31",
      description: "A lighthouse keeper hiding a secret that could unravel Elara's entire worldview.",
      traits: ["Brooding", "Loyal", "Secretive"],
      color: "cool",
      relationships: ["Elara — complicated love", "Aldric — old enemy"],
    },
    {
      id: 3,
      name: "Maren Ashby",
      role: "Antagonist",
      age: "27",
      description: "Elara's former closest friend, now working for the organization hunting her gift.",
      traits: ["Ambitious", "Conflicted", "Sharp"],
      color: "neutral",
      relationships: ["Elara — best friend turned rival", "Aldric — mentor"],
    },
    {
      id: 4,
      name: "Aldric Hume",
      role: "Villain",
      age: "58",
      description: "Head of the cartographer's guild. Wants to weaponize Elara's ability.",
      traits: ["Cold", "Calculating", "Charismatic"],
      color: "dark",
      relationships: ["Maren — mentor", "Kael — old enemy"],
    },
  ],
  ideas: [
    { id: 1, text: "Chapter 3 — what if the map Elara draws of the future starts changing *after* she's already drawn it?", tag: "Plot Twist", pinned: true },
    { id: 2, text: "The lighthouse has no light source. Kael built it that way on purpose.", tag: "Mystery", pinned: true },
    { id: 3, text: "Scene where Elara and Maren revisit their childhood town — contrast warmth of memory vs. cold reality now", tag: "Scene Idea", pinned: false },
    { id: 4, text: "Theme: cartography as a metaphor for the lies we tell ourselves about where we're going", tag: "Theme", pinned: false },
    { id: 5, text: "Aldric's backstory — he had a daughter who also had the gift. She died because of it.", tag: "Backstory", pinned: false },
    { id: 6, text: "End of Part 1 — Elara burns all her maps. Symbolic death of her identity.", tag: "Structure", pinned: false },
  ],
  scenes: [
    { id: 1, title: "The First Map", chapter: "Ch. 1", status: "done", pov: "Elara", location: "Her studio", notes: "Establish the gift. Melancholy, quiet." },
    { id: 2, title: "The Lighthouse", chapter: "Ch. 2", status: "done", pov: "Elara", location: "Coastal cliffs", notes: "First meeting with Kael. Tension." },
    { id: 3, title: "Guild Interview", chapter: "Ch. 3", status: "done", pov: "Elara", location: "The Guild Hall", notes: "Aldric appears. Unsettling politeness." },
    { id: 4, title: "Maren's Return", chapter: "Ch. 4", status: "writing", pov: "Maren", location: "The old town", notes: "Dual POV scene — rewrite needed." },
    { id: 5, title: "The Map Changes", chapter: "Ch. 5", status: "planned", pov: "Elara", location: "Her studio", notes: "The big reveal. Slow burn dread." },
    { id: 6, title: "Kael's Secret", chapter: "Ch. 6", status: "planned", pov: "Kael", location: "Lighthouse", notes: "First time in his POV." },
    { id: 7, title: "Part 1 Ending", chapter: "Ch. 7", status: "planned", pov: "Elara", location: "Burning maps", notes: "Emotional devastation. Rain." },
  ],
  timeline: [
    { id: 1, year: "Year 0", event: "Elara discovers her gift, age 12", type: "backstory" },
    { id: 2, year: "Year 0", event: "Guild finds out — keeps secret for now", type: "backstory" },
    { id: 3, year: "Year 8", event: "Elara & Maren's falling out", type: "backstory" },
    { id: 4, year: "Year 16", event: "Present day — story begins", type: "present" },
    { id: 5, year: "Week 1", event: "Elara draws the first future map", type: "present" },
    { id: 6, year: "Week 2", event: "Kael's identity revealed to reader (not Elara)", type: "present" },
    { id: 7, year: "Week 3", event: "Maren hired by Aldric", type: "present" },
    { id: 8, year: "Week 4", event: "Maps start changing", type: "present" },
    { id: 9, year: "Future", event: "The final confrontation at the Guild", type: "future" },
    { id: 10, year: "Future", event: "Elara chooses: burn the gift or weaponize it", type: "future" },
  ],
};

const tagColors: Record<string, string> = {
  "Plot Twist": "bg-orange-100 text-orange-700",
  "Mystery": "bg-teal-100 text-teal-700",
  "Scene Idea": "bg-rose-100 text-rose-700",
  "Theme": "bg-violet-100 text-violet-700",
  "Backstory": "bg-amber-100 text-amber-700",
  "Structure": "bg-sky-100 text-sky-700",
};

const statusConfig: Record<string, { label: string; color: string }> = {
  done: { label: "Done", color: "bg-teal-100 text-teal-700" },
  writing: { label: "Writing", color: "bg-amber-100 text-amber-700" },
  planned: { label: "Planned", color: "bg-muted text-muted-foreground" },
};

const characterColors: Record<string, string> = {
  warm: "from-amber-100 to-orange-50 border-amber-200",
  cool: "from-sky-100 to-teal-50 border-sky-200",
  neutral: "from-rose-100 to-pink-50 border-rose-200",
  dark: "from-slate-100 to-gray-50 border-slate-200",
};

const timelineTypeColors: Record<string, string> = {
  backstory: "bg-muted text-muted-foreground border-border",
  present: "bg-amber-50 text-amber-800 border-amber-200",
  future: "bg-teal-50 text-teal-800 border-teal-200",
};

export default function Index() {
  const [tab, setTab] = useState<Tab>("hub");
  const [data, setData] = useState(initialState);
  const [selectedChar, setSelectedChar] = useState<number | null>(null);
  const [newIdea, setNewIdea] = useState("");
  const [newWordCount, setNewWordCount] = useState("");
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(data.bookTitle);
  const [newScene, setNewScene] = useState({ title: "", chapter: "", pov: "", location: "", notes: "" });
  const [addingScene, setAddingScene] = useState(false);
  const [newTimelineEvent, setNewTimelineEvent] = useState({ year: "", event: "", type: "present" });
  const [addingTimeline, setAddingTimeline] = useState(false);

  const progress = Math.min(100, (data.wordCount / data.wordGoal) * 100);
  const wordsRemaining = Math.max(0, data.wordGoal - data.wordCount);
  const maxSession = Math.max(...data.writingSessions.map(s => s.words));

  const navItems: { id: Tab; label: string; icon: string }[] = [
    { id: "hub", label: "Hub", icon: "LayoutDashboard" },
    { id: "characters", label: "Characters", icon: "Users" },
    { id: "ideas", label: "Ideas", icon: "Lightbulb" },
    { id: "scenes", label: "Scenes", icon: "Film" },
    { id: "timeline", label: "Timeline", icon: "GitBranch" },
  ];

  function addIdea() {
    if (!newIdea.trim()) return;
    setData(d => ({
      ...d,
      ideas: [{ id: Date.now(), text: newIdea.trim(), tag: "Scene Idea", pinned: false }, ...d.ideas],
    }));
    setNewIdea("");
  }

  function togglePin(id: number) {
    setData(d => ({
      ...d,
      ideas: d.ideas.map(i => i.id === id ? { ...i, pinned: !i.pinned } : i),
    }));
  }

  function deleteIdea(id: number) {
    setData(d => ({ ...d, ideas: d.ideas.filter(i => i.id !== id) }));
  }

  function logWords() {
    const n = parseInt(newWordCount);
    if (isNaN(n) || n <= 0) return;
    setData(d => ({
      ...d,
      wordCount: d.wordCount + n,
      writingSessions: [{ date: "Today", words: n }, ...d.writingSessions.slice(0, 6)],
    }));
    setNewWordCount("");
  }

  function saveTitle() {
    setData(d => ({ ...d, bookTitle: titleInput || d.bookTitle }));
    setEditingTitle(false);
  }

  function addScene() {
    if (!newScene.title.trim()) return;
    setData(d => ({
      ...d,
      scenes: [...d.scenes, { id: Date.now(), status: "planned", ...newScene }],
    }));
    setNewScene({ title: "", chapter: "", pov: "", location: "", notes: "" });
    setAddingScene(false);
  }

  function cycleStatus(id: number) {
    const order = ["planned", "writing", "done"];
    setData(d => ({
      ...d,
      scenes: d.scenes.map(s => {
        if (s.id !== id) return s;
        const next = order[(order.indexOf(s.status) + 1) % order.length];
        return { ...s, status: next };
      }),
    }));
  }

  function addTimelineEvent() {
    if (!newTimelineEvent.event.trim()) return;
    setData(d => ({
      ...d,
      timeline: [...d.timeline, { id: Date.now(), ...newTimelineEvent }],
    }));
    setNewTimelineEvent({ year: "", event: "", type: "present" });
    setAddingTimeline(false);
  }

  const selectedCharData = data.characters.find(c => c.id === selectedChar);

  return (
    <div className="grain-overlay min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <header className="mb-10 animate-fade-in">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              {editingTitle ? (
                <input
                  autoFocus
                  value={titleInput}
                  onChange={e => setTitleInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && saveTitle()}
                  onBlur={saveTitle}
                  className="font-display text-4xl md:text-5xl font-light bg-transparent border-b-2 border-amber focus:outline-none text-ink"
                />
              ) : (
                <h1
                  onClick={() => setEditingTitle(true)}
                  className="font-display text-4xl md:text-5xl font-light text-ink cursor-text hover:text-primary transition-colors group flex items-center gap-2"
                >
                  {data.bookTitle}
                  <Icon name="Pencil" size={16} className="opacity-0 group-hover:opacity-40 transition-opacity mt-2" />
                </h1>
              )}
              <p className="font-handwrite text-xl text-muted-foreground mt-1">{data.bookGenre} · In Progress</p>
            </div>
            <div className="text-right">
              <div className="font-display text-3xl font-medium text-ink">{data.wordCount.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground font-body">words written</div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex gap-1.5 mb-8 flex-wrap animate-fade-in delay-100">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setTab(item.id); setSelectedChar(null); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium transition-all ${
                tab === item.id
                  ? "bg-ink text-parchment shadow-sm"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground"
              }`}
            >
              <Icon name={item.icon} size={15} />
              {item.label}
            </button>
          ))}
        </nav>

        {/* ── HUB ── */}
        {tab === "hub" && (
          <div className="tab-content space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 card-hover animate-fade-in delay-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-2xl font-medium text-ink">Word Count</h2>
                <span className="font-handwrite text-lg text-muted-foreground">{Math.round(progress)}% complete</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden mb-3">
                <div className="progress-bar-inner h-full rounded-full" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex justify-between text-sm text-muted-foreground font-body">
                <span>{data.wordCount.toLocaleString()} written</span>
                <span>{wordsRemaining.toLocaleString()} to go</span>
                <span>Goal: {data.wordGoal.toLocaleString()}</span>
              </div>
              <div className="mt-5 flex gap-2">
                <input
                  type="number"
                  placeholder="Words written today..."
                  value={newWordCount}
                  onChange={e => setNewWordCount(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && logWords()}
                  className="flex-1 bg-muted border border-border rounded-xl px-4 py-2 text-sm font-body text-ink placeholder:text-muted-foreground"
                />
                <button
                  onClick={logWords}
                  className="bg-ink text-parchment px-5 py-2 rounded-xl text-sm font-body font-medium hover:bg-primary transition-colors"
                >
                  + Log
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6 card-hover animate-fade-in delay-300">
                <h3 className="font-display text-xl font-medium text-ink mb-4">Recent Sessions</h3>
                <div className="flex items-end gap-2 h-24">
                  {data.writingSessions.map((s, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md transition-all"
                        style={{
                          height: `${(s.words / maxSession) * 80}px`,
                          background: i === 0
                            ? "linear-gradient(180deg, hsl(35, 75%, 52%), hsl(185, 45%, 42%))"
                            : "hsl(var(--muted))",
                        }}
                      />
                      <span className="text-[10px] text-muted-foreground">{s.date.split(" ")[1] || s.date}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 text-xs text-muted-foreground font-body">
                  Latest: <span className="text-amber font-medium">{data.writingSessions[0]?.words.toLocaleString()} words</span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Characters", value: data.characters.length, icon: "Users", color: "text-amber", tabId: "characters" as Tab },
                  { label: "Scenes", value: data.scenes.length, icon: "Film", color: "text-teal", tabId: "scenes" as Tab },
                  { label: "Ideas", value: data.ideas.length, icon: "Lightbulb", color: "text-rose-400", tabId: "ideas" as Tab },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`bg-card border border-border rounded-2xl p-5 card-hover cursor-pointer animate-fade-in delay-${(i + 3) * 100}`}
                    onClick={() => setTab(stat.tabId)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-display text-3xl font-medium text-ink">{stat.value}</div>
                        <div className="text-xs text-muted-foreground font-body mt-0.5">{stat.label}</div>
                      </div>
                      <Icon name={stat.icon} size={22} className={stat.color} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 animate-fade-in delay-400">
              <h3 className="font-display text-xl font-medium text-ink mb-4">Pinned Ideas</h3>
              <div className="space-y-3">
                {data.ideas.filter(i => i.pinned).length === 0 && (
                  <p className="text-muted-foreground text-sm font-body italic">No pinned ideas yet — pin something from the Ideas tab.</p>
                )}
                {data.ideas.filter(i => i.pinned).map(idea => (
                  <div key={idea.id} className="flex items-start gap-3 bg-parchment border border-border/50 rounded-xl p-3">
                    <Icon name="Pin" size={14} className="text-amber mt-0.5 shrink-0" />
                    <p className="font-handwrite text-base text-ink leading-snug">{idea.text}</p>
                    <span className={`ml-auto shrink-0 text-xs px-2 py-0.5 rounded-full ${tagColors[idea.tag] || "bg-muted text-muted-foreground"}`}>{idea.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── CHARACTERS ── */}
        {tab === "characters" && (
          <div className="tab-content">
            {selectedChar && selectedCharData ? (
              <div className="animate-scale-in">
                <button
                  onClick={() => setSelectedChar(null)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-5 font-body transition-colors"
                >
                  <Icon name="ArrowLeft" size={15} /> All characters
                </button>
                <div className={`bg-gradient-to-br ${characterColors[selectedCharData.color]} border rounded-2xl p-8`}>
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="font-display text-4xl font-medium text-ink">{selectedCharData.name}</div>
                      <div className="font-handwrite text-xl text-muted-foreground mt-0.5">{selectedCharData.role} · Age {selectedCharData.age}</div>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {selectedCharData.traits.map(t => (
                        <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/60 border border-white/80 text-ink font-body">{t}</span>
                      ))}
                    </div>
                  </div>
                  <p className="font-display text-xl italic font-light text-ink/80 mt-6 leading-relaxed">{selectedCharData.description}</p>
                  <div className="mt-8">
                    <h4 className="font-body text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">Relationships</h4>
                    <div className="space-y-2">
                      {selectedCharData.relationships.map(r => (
                        <div key={r} className="flex items-center gap-2 bg-white/40 rounded-xl px-4 py-2.5">
                          <Icon name="Link" size={13} className="text-muted-foreground shrink-0" />
                          <span className="font-body text-sm text-ink">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-3xl font-light text-ink">Characters</h2>
                  <span className="font-handwrite text-lg text-muted-foreground">{data.characters.length} cast</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.characters.map((char, i) => (
                    <div
                      key={char.id}
                      onClick={() => setSelectedChar(char.id)}
                      className={`bg-gradient-to-br ${characterColors[char.color]} border rounded-2xl p-5 cursor-pointer card-hover animate-fade-in`}
                      style={{ animationDelay: `${i * 0.08}s`, opacity: 0 }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-display text-xl font-medium text-ink">{char.name}</div>
                          <div className="font-handwrite text-base text-muted-foreground">{char.role}</div>
                        </div>
                        <span className="text-xs bg-white/50 border border-white/70 text-ink px-2.5 py-0.5 rounded-full font-body">Age {char.age}</span>
                      </div>
                      <p className="font-body text-sm text-ink/70 mt-3 leading-relaxed line-clamp-2">{char.description}</p>
                      <div className="flex gap-1.5 mt-3 flex-wrap">
                        {char.traits.map(t => (
                          <span key={t} className="text-xs text-ink/60 bg-white/40 px-2 py-0.5 rounded-full font-body">{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 bg-card border border-border rounded-2xl p-6 animate-fade-in delay-400">
                  <h3 className="font-display text-2xl font-light text-ink mb-1">Relationship Web</h3>
                  <p className="text-sm text-muted-foreground font-body mb-5">Click a character to see their connections in detail</p>
                  <div className="relative flex items-center justify-center h-52">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-full h-full" viewBox="0 0 400 200">
                        <line x1="200" y1="100" x2="80" y2="40" stroke="hsl(35,75%,52%)" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.6" />
                        <line x1="200" y1="100" x2="320" y2="40" stroke="hsl(185,45%,42%)" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.5" />
                        <line x1="200" y1="100" x2="80" y2="160" stroke="hsl(var(--border))" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.6" />
                        <line x1="200" y1="100" x2="320" y2="160" stroke="hsl(var(--border))" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.4" />
                        <line x1="80" y1="160" x2="320" y2="160" stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="3,4" opacity="0.3" />
                        <line x1="80" y1="40" x2="320" y2="40" stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="3,4" opacity="0.3" />
                      </svg>
                    </div>
                    {[
                      { char: data.characters[0], pos: "left-8 top-2", ring: "ring-amber-200" },
                      { char: data.characters[1], pos: "right-8 top-2", ring: "ring-teal-200" },
                      { char: data.characters[2], pos: "left-8 bottom-2", ring: "ring-rose-200" },
                      { char: data.characters[3], pos: "right-8 bottom-2", ring: "ring-slate-200" },
                    ].map(({ char, pos, ring }) => (
                      <button
                        key={char.id}
                        onClick={() => setSelectedChar(char.id)}
                        className={`absolute ${pos} text-center group`}
                      >
                        <div className={`w-12 h-12 rounded-full bg-parchment border-2 border-border ring-4 ${ring} flex items-center justify-center mx-auto mb-1 group-hover:scale-110 transition-transform`}>
                          <span className="font-display text-lg font-medium text-ink">{char.name[0]}</span>
                        </div>
                        <span className="text-xs font-body text-muted-foreground leading-tight block">{char.name.split(" ")[0]}</span>
                      </button>
                    ))}
                    <div className="text-center">
                      <div className="w-14 h-14 rounded-full bg-ink border-2 border-amber-300/30 flex items-center justify-center mx-auto mb-1">
                        <Icon name="BookOpen" size={20} className="text-parchment" />
                      </div>
                      <span className="text-xs font-handwrite text-muted-foreground">Story</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── IDEAS ── */}
        {tab === "ideas" && (
          <div className="tab-content">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-3xl font-light text-ink">Ideas Board</h2>
              <span className="font-handwrite text-lg text-muted-foreground">{data.ideas.length} ideas</span>
            </div>

            <div className="flex gap-2 mb-6">
              <textarea
                placeholder="Capture an idea before it disappears..."
                value={newIdea}
                onChange={e => setNewIdea(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    addIdea();
                  }
                }}
                rows={2}
                className="flex-1 bg-card border border-border rounded-xl px-4 py-3 font-handwrite text-base text-ink placeholder:text-muted-foreground resize-none"
              />
              <button
                onClick={addIdea}
                className="bg-ink text-parchment px-5 rounded-xl text-sm font-body font-medium hover:bg-primary transition-colors self-stretch"
              >
                <Icon name="Plus" size={18} />
              </button>
            </div>

            {data.ideas.filter(i => i.pinned).length > 0 && (
              <div className="mb-5">
                <p className="text-xs font-body font-medium text-muted-foreground uppercase tracking-wider mb-2">Pinned</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.ideas.filter(i => i.pinned).map((idea, idx) => (
                    <IdeaCard key={idea.id} idea={idea} idx={idx} onPin={togglePin} onDelete={deleteIdea} tagColors={tagColors} />
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs font-body font-medium text-muted-foreground uppercase tracking-wider mb-2">All Ideas</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.ideas.filter(i => !i.pinned).map((idea, idx) => (
                <IdeaCard key={idea.id} idea={idea} idx={idx} onPin={togglePin} onDelete={deleteIdea} tagColors={tagColors} />
              ))}
            </div>
          </div>
        )}

        {/* ── SCENES ── */}
        {tab === "scenes" && (
          <div className="tab-content">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-3xl font-light text-ink">Scene Planner</h2>
              <button
                onClick={() => setAddingScene(v => !v)}
                className="flex items-center gap-1.5 bg-ink text-parchment px-4 py-2 rounded-full text-sm font-body font-medium hover:bg-primary transition-colors"
              >
                <Icon name="Plus" size={14} /> Add Scene
              </button>
            </div>

            <div className="flex gap-3 mb-5">
              {Object.entries(statusConfig).map(([k, v]) => (
                <span key={k} className={`text-xs px-2.5 py-1 rounded-full font-body ${v.color}`}>{v.label}</span>
              ))}
              <span className="text-xs text-muted-foreground font-body self-center">· Click status to cycle</span>
            </div>

            <div className="space-y-2.5">
              {data.scenes.map((scene, i) => (
                <div
                  key={scene.id}
                  className="bg-card border border-border rounded-xl px-5 py-4 flex items-start gap-4 card-hover animate-fade-in"
                  style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}
                >
                  <div className="shrink-0 w-10 text-center">
                    <div className="font-display text-lg font-medium text-ink">{i + 1}</div>
                    <div className="text-[10px] text-muted-foreground font-body">Ch.</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display text-lg font-medium text-ink">{scene.title}</span>
                      <button
                        onClick={() => cycleStatus(scene.id)}
                        className={`text-xs px-2.5 py-0.5 rounded-full font-body cursor-pointer hover:opacity-80 transition-opacity ${statusConfig[scene.status].color}`}
                      >
                        {statusConfig[scene.status].label}
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground font-body">
                      <span className="flex items-center gap-1"><Icon name="User" size={11} />{scene.pov}</span>
                      <span className="flex items-center gap-1"><Icon name="MapPin" size={11} />{scene.location}</span>
                    </div>
                    {scene.notes && <p className="font-handwrite text-sm text-ink/60 mt-1.5">{scene.notes}</p>}
                  </div>
                </div>
              ))}
            </div>

            {addingScene && (
              <div className="mt-5 bg-parchment border border-amber-200 rounded-2xl p-5 animate-scale-in space-y-3">
                <h4 className="font-display text-xl font-medium text-ink">New Scene</h4>
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="Scene title" value={newScene.title} onChange={e => setNewScene(s => ({ ...s, title: e.target.value }))} className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                  <input placeholder="Chapter (e.g. Ch. 8)" value={newScene.chapter} onChange={e => setNewScene(s => ({ ...s, chapter: e.target.value }))} className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                  <input placeholder="POV character" value={newScene.pov} onChange={e => setNewScene(s => ({ ...s, pov: e.target.value }))} className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                  <input placeholder="Location" value={newScene.location} onChange={e => setNewScene(s => ({ ...s, location: e.target.value }))} className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                </div>
                <input placeholder="Notes..." value={newScene.notes} onChange={e => setNewScene(s => ({ ...s, notes: e.target.value }))} className="w-full bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                <div className="flex gap-2">
                  <button onClick={addScene} className="bg-ink text-parchment px-5 py-2 rounded-xl text-sm font-body font-medium hover:bg-primary transition-colors">Add Scene</button>
                  <button onClick={() => setAddingScene(false)} className="px-4 py-2 rounded-xl text-sm font-body text-muted-foreground hover:text-foreground border border-border transition-colors">Cancel</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── TIMELINE ── */}
        {tab === "timeline" && (
          <div className="tab-content">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-3xl font-light text-ink">Story Timeline</h2>
              <button
                onClick={() => setAddingTimeline(v => !v)}
                className="flex items-center gap-1.5 bg-ink text-parchment px-4 py-2 rounded-full text-sm font-body font-medium hover:bg-primary transition-colors"
              >
                <Icon name="Plus" size={14} /> Add Event
              </button>
            </div>

            <div className="flex gap-3 mb-6">
              {[
                { type: "backstory", label: "Backstory" },
                { type: "present", label: "Present" },
                { type: "future", label: "Future" },
              ].map(({ type, label }) => (
                <span key={type} className={`text-xs px-2.5 py-1 rounded-full font-body border ${timelineTypeColors[type]}`}>{label}</span>
              ))}
            </div>

            <div className="relative">
              <div className="absolute left-[88px] top-0 bottom-0 w-px bg-gradient-to-b from-amber-300 via-teal-300 to-transparent" />
              <div className="space-y-3">
                {data.timeline.map((ev, i) => (
                  <div
                    key={ev.id}
                    className="flex items-center gap-4 animate-fade-in"
                    style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}
                  >
                    <span className="w-20 text-right text-xs font-body text-muted-foreground shrink-0">{ev.year}</span>
                    <div className={`w-3 h-3 rounded-full border-2 shrink-0 z-10 ${
                      ev.type === "present" ? "bg-amber-400 border-amber-400" :
                      ev.type === "future" ? "bg-teal-400 border-teal-400" :
                      "bg-muted-foreground/40 border-muted-foreground/40"
                    }`} />
                    <div className={`flex-1 px-4 py-2.5 rounded-xl border text-sm font-body text-ink card-hover ${timelineTypeColors[ev.type]}`}>
                      {ev.event}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {addingTimeline && (
              <div className="mt-6 bg-parchment border border-teal-200 rounded-2xl p-5 animate-scale-in space-y-3">
                <h4 className="font-display text-xl font-medium text-ink">New Event</h4>
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="Year / Time label" value={newTimelineEvent.year} onChange={e => setNewTimelineEvent(s => ({ ...s, year: e.target.value }))} className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                  <select value={newTimelineEvent.type} onChange={e => setNewTimelineEvent(s => ({ ...s, type: e.target.value }))} className="bg-white border border-border rounded-xl px-3 py-2 text-sm font-body">
                    <option value="backstory">Backstory</option>
                    <option value="present">Present</option>
                    <option value="future">Future</option>
                  </select>
                </div>
                <input placeholder="Describe the event..." value={newTimelineEvent.event} onChange={e => setNewTimelineEvent(s => ({ ...s, event: e.target.value }))} className="w-full bg-white border border-border rounded-xl px-3 py-2 text-sm font-body" />
                <div className="flex gap-2">
                  <button onClick={addTimelineEvent} className="bg-ink text-parchment px-5 py-2 rounded-xl text-sm font-body font-medium hover:bg-primary transition-colors">Add Event</button>
                  <button onClick={() => setAddingTimeline(false)} className="px-4 py-2 rounded-xl text-sm font-body text-muted-foreground hover:text-foreground border border-border transition-colors">Cancel</button>
                </div>
              </div>
            )}
          </div>
        )}

        <footer className="mt-16 text-center">
          <p className="font-handwrite text-lg text-muted-foreground/50">keep writing ✦</p>
        </footer>
      </div>
    </div>
  );
}

function IdeaCard({
  idea,
  idx,
  onPin,
  onDelete,
  tagColors,
}: {
  idea: { id: number; text: string; tag: string; pinned: boolean };
  idx: number;
  onPin: (id: number) => void;
  onDelete: (id: number) => void;
  tagColors: Record<string, string>;
}) {
  return (
    <div
      className={`bg-card border rounded-xl p-4 card-hover animate-fade-in ${idea.pinned ? "border-amber-200 bg-amber-50/50" : "border-border"}`}
      style={{ animationDelay: `${idx * 0.06}s`, opacity: 0 }}
    >
      <p className="font-handwrite text-base text-ink leading-snug mb-3">{idea.text}</p>
      <div className="flex items-center justify-between">
        <span className={`text-xs px-2.5 py-0.5 rounded-full font-body ${tagColors[idea.tag] || "bg-muted text-muted-foreground"}`}>{idea.tag}</span>
        <div className="flex gap-1">
          <button
            onClick={() => onPin(idea.id)}
            className={`p-1.5 rounded-lg hover:bg-muted transition-colors ${idea.pinned ? "text-amber-500" : "text-muted-foreground hover:text-amber-500"}`}
          >
            <Icon name="Pin" size={13} />
          </button>
          <button
            onClick={() => onDelete(idea.id)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
          >
            <Icon name="Trash2" size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
