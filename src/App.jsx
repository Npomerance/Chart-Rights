import React, { useState, useEffect } from 'react';

const mockWeeklyData = {
  "2024-W48": {
    weekEnding: "Dec 1, 2024",
    artists: [
      { rank: 1, name: "Taylor Swift", streams: 98500000, change: 0, image: "🎤", genre: "Pop", monthlyListeners: 82400000, ownership: { masters: "Self-owned (Taylor's Versions)", mastersLabel: "Taylor Swift (Independent)", publishing: "Sony/ATV (partial), Self-owned", publishingCompany: "TASRM / Sony Music Publishing", distribution: "Republic Records (UMG)", notes: "Owns masters for all 'Taylor's Version' re-recordings. Original 1-6 albums owned by Shamrock Holdings.", dealType: "self-owned" } },
      { rank: 2, name: "The Weeknd", streams: 87200000, change: 1, image: "🌙", genre: "R&B/Pop", monthlyListeners: 77100000, ownership: { masters: "Republic Records", mastersLabel: "Universal Music Group", publishing: "Universal Music Publishing Group", publishingCompany: "Sal&Co / UMPG", distribution: "Republic Records (UMG)", notes: "Signed to XO Records, joint venture with Republic. Standard major label deal.", dealType: "major" } },
      { rank: 3, name: "Bad Bunny", streams: 82100000, change: -1, image: "🐰", genre: "Reggaeton/Latin", monthlyListeners: 68900000, ownership: { masters: "Rimas Entertainment", mastersLabel: "Rimas Entertainment (Independent)", publishing: "Rimas Publishing", publishingCompany: "Rimas Publishing", distribution: "The Orchard (Sony)", notes: "Signed to independent Puerto Rican label Rimas. Distribution through Sony but masters stay with Rimas.", dealType: "independent" } },
      { rank: 4, name: "Drake", streams: 76800000, change: 2, image: "🦉", genre: "Hip-Hop", monthlyListeners: 71200000, ownership: { masters: "Republic Records", mastersLabel: "Universal Music Group", publishing: "Frozen Moments (Self-owned)", publishingCompany: "Frozen Moments Music", distribution: "Republic/OVO Sound", notes: "Owns publishing through Frozen Moments. Masters with Republic through OVO Sound joint venture.", dealType: "major-favorable" } },
      { rank: 5, name: "Peso Pluma", streams: 71500000, change: 3, image: "🪶", genre: "Regional Mexican", monthlyListeners: 52300000, ownership: { masters: "Double P Records", mastersLabel: "Double P Records (Self-owned)", publishing: "Self-published", publishingCompany: "Double P Publishing", distribution: "Double P / Prajin Music", notes: "Owns masters and publishing through his label Double P Records. Distribution partnership only.", dealType: "self-owned" } },
      { rank: 6, name: "Morgan Wallen", streams: 68900000, change: -2, image: "🤠", genre: "Country", monthlyListeners: 59100000, ownership: { masters: "Big Loud Records", mastersLabel: "Big Loud Records (Independent)", publishing: "Big Loud Publishing", publishingCompany: "Big Loud Mountain", distribution: "Republic Records (UMG)", notes: "Signed to Nashville independent Big Loud. Distribution partnership with Republic.", dealType: "independent" } },
      { rank: 7, name: "Billie Eilish", streams: 65200000, change: 1, image: "🖤", genre: "Pop/Alternative", monthlyListeners: 61800000, ownership: { masters: "Darkroom/Interscope Records", mastersLabel: "Universal Music Group", publishing: "Universal Music Publishing Group", publishingCompany: "UMPG / Kobalt", distribution: "Interscope Records (UMG)", notes: "Traditional major label deal through Darkroom/Interscope.", dealType: "major" } },
      { rank: 8, name: "Karol G", streams: 62800000, change: 4, image: "💙", genre: "Reggaeton/Latin", monthlyListeners: 48700000, ownership: { masters: "Universal Music Latin", mastersLabel: "Universal Music Group", publishing: "Universal Music Publishing Group", publishingCompany: "UMPG Latin", distribution: "Universal Music Latin", notes: "Signed to Universal Music Latin Entertainment. Standard major label structure.", dealType: "major" } },
      { rank: 9, name: "Travis Scott", streams: 59400000, change: -1, image: "🌵", genre: "Hip-Hop", monthlyListeners: 54600000, ownership: { masters: "Cactus Jack / Epic Records", mastersLabel: "Sony Music Entertainment", publishing: "Cactus Jack Publishing (Self-owned)", publishingCompany: "Cactus Jack Publishing", distribution: "Epic Records (Sony)", notes: "Owns publishing through Cactus Jack. Masters through Cactus Jack/Epic joint venture with Sony.", dealType: "major-favorable" } },
      { rank: 10, name: "SZA", streams: 57100000, change: 2, image: "🦋", genre: "R&B", monthlyListeners: 52900000, ownership: { masters: "Top Dawg Entertainment / RCA Records", mastersLabel: "Sony Music Entertainment", publishing: "Sony Music Publishing", publishingCompany: "Sony Music Publishing", distribution: "RCA Records (Sony)", notes: "Signed to TDE/RCA Records. Has spoken publicly about contract frustrations.", dealType: "major" } },
    ]
  },
  "2024-W47": {
    weekEnding: "Nov 24, 2024",
    artists: [
      { rank: 1, name: "Taylor Swift", streams: 97800000, change: 0, image: "🎤", genre: "Pop", monthlyListeners: 82000000, ownership: { masters: "Self-owned", mastersLabel: "Taylor Swift (Independent)", publishing: "Self-owned (partial)", publishingCompany: "TASRM / Sony Music Publishing", distribution: "Republic Records (UMG)", notes: "Owns re-recordings.", dealType: "self-owned" } },
      { rank: 2, name: "Bad Bunny", streams: 85600000, change: 1, image: "🐰", genre: "Reggaeton/Latin", monthlyListeners: 68500000, ownership: { masters: "Rimas Entertainment", mastersLabel: "Rimas Entertainment (Independent)", publishing: "Rimas Publishing", publishingCompany: "Rimas Publishing", distribution: "The Orchard (Sony)", notes: "Independent label.", dealType: "independent" } },
      { rank: 3, name: "The Weeknd", streams: 84200000, change: -1, image: "🌙", genre: "R&B/Pop", monthlyListeners: 76800000, ownership: { masters: "Republic Records", mastersLabel: "Universal Music Group", publishing: "UMPG", publishingCompany: "Sal&Co / UMPG", distribution: "Republic Records (UMG)", notes: "Major label.", dealType: "major" } },
      { rank: 4, name: "Morgan Wallen", streams: 72100000, change: 2, image: "🤠", genre: "Country", monthlyListeners: 58800000, ownership: { masters: "Big Loud Records", mastersLabel: "Big Loud Records (Independent)", publishing: "Big Loud Publishing", publishingCompany: "Big Loud Mountain", distribution: "Republic Records (UMG)", notes: "Nashville independent.", dealType: "independent" } },
      { rank: 5, name: "Peso Pluma", streams: 69800000, change: 1, image: "🪶", genre: "Regional Mexican", monthlyListeners: 51900000, ownership: { masters: "Double P Records", mastersLabel: "Double P Records (Self-owned)", publishing: "Self-published", publishingCompany: "Double P Publishing", distribution: "Double P / Prajin Music", notes: "Own label.", dealType: "self-owned" } },
      { rank: 6, name: "Drake", streams: 68500000, change: -2, image: "🦉", genre: "Hip-Hop", monthlyListeners: 70900000, ownership: { masters: "Republic Records", mastersLabel: "Universal Music Group", publishing: "Frozen Moments (Self-owned)", publishingCompany: "Frozen Moments Music", distribution: "Republic/OVO Sound", notes: "Owns publishing.", dealType: "major-favorable" } },
      { rank: 7, name: "Billie Eilish", streams: 63800000, change: 0, image: "🖤", genre: "Pop/Alternative", monthlyListeners: 61500000, ownership: { masters: "Interscope Records", mastersLabel: "Universal Music Group", publishing: "UMPG", publishingCompany: "UMPG / Kobalt", distribution: "Interscope Records (UMG)", notes: "Major label.", dealType: "major" } },
      { rank: 8, name: "Travis Scott", streams: 61200000, change: 1, image: "🌵", genre: "Hip-Hop", monthlyListeners: 54200000, ownership: { masters: "Cactus Jack / Epic", mastersLabel: "Sony Music Entertainment", publishing: "Self-owned", publishingCompany: "Cactus Jack Publishing", distribution: "Epic Records (Sony)", notes: "Owns publishing.", dealType: "major-favorable" } },
      { rank: 9, name: "SZA", streams: 58900000, change: 3, image: "🦋", genre: "R&B", monthlyListeners: 52500000, ownership: { masters: "TDE / RCA Records", mastersLabel: "Sony Music Entertainment", publishing: "Sony Music Publishing", publishingCompany: "Sony Music Publishing", distribution: "RCA Records (Sony)", notes: "Major label.", dealType: "major" } },
      { rank: 10, name: "Karol G", streams: 56400000, change: -1, image: "💙", genre: "Reggaeton/Latin", monthlyListeners: 48200000, ownership: { masters: "Universal Music Latin", mastersLabel: "Universal Music Group", publishing: "UMPG", publishingCompany: "UMPG Latin", distribution: "Universal Music Latin", notes: "Major label.", dealType: "major" } },
    ]
  }
};

const recommendedArtists = [
  { name: "Peso Pluma", image: "🪶", genre: "Regional Mexican", monthlyListeners: 52300000, trend: "+340% YoY", chartPeak: 5, ownership: { mastersLabel: "Double P Records (Self-owned)", publishingCompany: "Double P Publishing", dealType: "self-owned" }, whyReach: "Owns all masters and publishing. Explosive growth in regional Mexican genre. Open to brand partnerships. No major label gatekeepers.", contactApproach: "Direct through management (Prajin/Double P). Artist-friendly deals possible.", riskLevel: "Low", opportunityScore: 98 },
  { name: "Zach Bryan", image: "🎸", genre: "Country/Folk", monthlyListeners: 45200000, trend: "+180% YoY", chartPeak: 12, ownership: { mastersLabel: "Warner Records (recent signing)", publishingCompany: "Self-published (Belting Bronco)", dealType: "major-favorable" }, whyReach: "Kept publishing rights in Warner deal. Authentic grassroots following. Known for artist-friendly collaborations.", contactApproach: "Through WME (William Morris). Publishing discussions don't require label approval.", riskLevel: "Low", opportunityScore: 94 },
  { name: "Grupo Frontera", image: "🎺", genre: "Regional Mexican", monthlyListeners: 31200000, trend: "+280% YoY", chartPeak: 14, ownership: { mastersLabel: "Rancho Humilde (Independent)", publishingCompany: "Self-published", dealType: "independent" }, whyReach: "Independent label with full ownership. Bad Bunny collaborations proved crossover potential. No major label barriers.", contactApproach: "Direct through Rancho Humilde. Artist-owned catalog means straightforward negotiations.", riskLevel: "Low", opportunityScore: 92 },
  { name: "Ice Spice", image: "🍦", genre: "Hip-Hop", monthlyListeners: 38100000, trend: "+520% YoY", chartPeak: 8, ownership: { mastersLabel: "10K Projects / Capitol (UMG)", publishingCompany: "Self-published (partial)", dealType: "major-favorable" }, whyReach: "Maintained partial publishing ownership. 10K Projects known for artist-friendly terms. Massive momentum.", contactApproach: "Through 10K Projects management. More flexible than traditional UMG structure.", riskLevel: "Medium", opportunityScore: 91 },
  { name: "Mk.gee", image: "🌊", genre: "Indie/Alternative", monthlyListeners: 8200000, trend: "+340% YoY", chartPeak: 45, ownership: { mastersLabel: "Self-released / R&R Digital", publishingCompany: "Self-published", dealType: "self-owned" }, whyReach: "Fully independent. Critical darling with growing mainstream crossover. Frank Ocean co-sign. Zero gatekeepers.", contactApproach: "Direct through management. Full creative and business control retained.", riskLevel: "Low", opportunityScore: 88 },
  { name: "Feid", image: "🐆", genre: "Reggaeton", monthlyListeners: 41800000, trend: "+145% YoY", chartPeak: 15, ownership: { mastersLabel: "Universal Music Latin", publishingCompany: "UMPG Latin (co-pub)", dealType: "major" }, whyReach: "Latin market expansion opportunity. Co-publishing structure allows some flexibility. Strong collab history.", contactApproach: "Through UMPG Latin for publishing. Masters require UML approval.", riskLevel: "Medium", opportunityScore: 86 },
  { name: "Chappell Roan", image: "💗", genre: "Pop", monthlyListeners: 34600000, trend: "+890% YoY", chartPeak: 18, ownership: { mastersLabel: "Island Records (UMG)", publishingCompany: "Sony Music Publishing", dealType: "major" }, whyReach: "Viral breakout - massive 2024 growth. Despite major label, cultural moment creates leverage. Publishing separate from masters.", contactApproach: "Split approach: Island for masters, Sony Music Publishing for sync/licensing.", riskLevel: "Medium", opportunityScore: 84 },
  { name: "Tyla", image: "💧", genre: "Afrobeats/Pop", monthlyListeners: 29400000, trend: "+620% YoY", chartPeak: 22, ownership: { mastersLabel: "Epic Records (Sony)", publishingCompany: "Sony Music Publishing", dealType: "major" }, whyReach: "Global Afrobeats crossover moment. 'Water' success creates negotiating power. New artist = potentially more flexible deal terms.", contactApproach: "Epic Records for full catalog discussions. Rising artist status means deal terms may be more negotiable.", riskLevel: "Medium", opportunityScore: 82 }
];

const weeks = Object.keys(mockWeeklyData).sort().reverse();

const ownershipCategories = {
  "self-owned": { label: "Self-Owned", color: "#10b981", description: "Artist owns their masters" },
  "independent": { label: "Independent", color: "#8b5cf6", description: "Signed to independent label" },
  "major-favorable": { label: "Major (Owns Publishing)", color: "#f59e0b", description: "Major label but owns publishing" },
  "major": { label: "Major Label", color: "#ef4444", description: "Traditional major label deal" }
};

const majorLabels = {
  "Universal Music Group": { color: "#ff6b6b", abbrev: "UMG" },
  "Sony Music Entertainment": { color: "#4ecdc4", abbrev: "SONY" },
  "Warner Music Group": { color: "#ffe66d", abbrev: "WMG" },
  "Independent": { color: "#a855f7", abbrev: "INDIE" }
};

const getMajorLabel = (mastersLabel) => {
  if (mastersLabel.includes("Universal") || mastersLabel.includes("UMG") || mastersLabel.includes("Republic") || mastersLabel.includes("Interscope") || mastersLabel.includes("Island") || mastersLabel.includes("Capitol")) return "Universal Music Group";
  if (mastersLabel.includes("Sony") || mastersLabel.includes("RCA") || mastersLabel.includes("Epic") || mastersLabel.includes("Columbia")) return "Sony Music Entertainment";
  if (mastersLabel.includes("Warner") || mastersLabel.includes("Atlantic") || mastersLabel.includes("Elektra")) return "Warner Music Group";
  return "Independent";
};

const formatStreams = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
  return num;
};

export default function MusicOwnershipTracker() {
  const [selectedWeek, setSelectedWeek] = useState(weeks[0]);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [activeTab, setActiveTab] = useState('charts');
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('opportunityScore');

  useEffect(() => { setTimeout(() => setIsLoading(false), 1200); }, []);

  const currentData = mockWeeklyData[selectedWeek];
  const labelStats = currentData.artists.reduce((acc, artist) => {
    const label = getMajorLabel(artist.ownership.mastersLabel);
    acc[label] = (acc[label] || 0) + 1;
    return acc;
  }, {});

  const sortedRecommendations = [...recommendedArtists].sort((a, b) => {
    if (sortBy === 'opportunityScore') return b.opportunityScore - a.opportunityScore;
    if (sortBy === 'monthlyListeners') return b.monthlyListeners - a.monthlyListeners;
    if (sortBy === 'risk') {
      const riskOrder = { 'Low': 0, 'Medium': 1, 'High': 2 };
      return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
    }
    return 0;
  });

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Space Mono', monospace" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;500;600;700;800&display=swap'); @keyframes bars { 0%, 100% { height: 20px; } 50% { height: 60px; } }`}</style>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '24px' }}>
            {[0, 1, 2, 3, 4].map(i => (<div key={i} style={{ width: '8px', background: 'linear-gradient(180deg, #1db954 0%, #1ed760 100%)', borderRadius: '4px', animation: `bars 0.8s ease-in-out ${i * 0.1}s infinite` }} />))}
          </div>
          <p style={{ color: '#1db954', fontSize: '14px', letterSpacing: '4px', textTransform: 'uppercase' }}>Loading Chart Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)', fontFamily: "'Syne', sans-serif", color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .artist-row { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; }
        .artist-row:hover { transform: translateX(8px); background: rgba(29, 185, 84, 0.1) !important; }
        .rec-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; }
        .rec-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
        ::-webkit-scrollbar-thumb { background: #1db954; border-radius: 3px; }
      `}</style>

      <div style={{ position: 'fixed', top: '-10%', right: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(29, 185, 84, 0.15) 0%, transparent 70%)', borderRadius: '50%', animation: 'float 8s ease-in-out infinite', pointerEvents: 'none' }} />

      <header style={{ padding: '32px 48px', borderBottom: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 100, background: 'rgba(10,10,10,0.8)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: 800, margin: 0, background: 'linear-gradient(135deg, #1db954 0%, #1ed760 50%, #ffffff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-1px' }}>CHART RIGHTS</h1>
              <p style={{ margin: '4px 0 0 0', color: 'rgba(255,255,255,0.5)', fontSize: '12px', fontFamily: "'Space Mono', monospace", letterSpacing: '2px', textTransform: 'uppercase' }}>Spotify Charts × Music Ownership Intelligence</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {[{ id: 'charts', label: '📊 Weekly Charts', desc: 'Top streaming artists' }, { id: 'recommendations', label: '🎯 Who to Talk To', desc: 'Artists worth reaching out to' }].map(tab => (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSelectedArtist(null); }} style={{ padding: '16px 28px', background: activeTab === tab.id ? 'linear-gradient(135deg, #1db954 0%, #1ed760 100%)' : 'rgba(255,255,255,0.03)', border: activeTab === tab.id ? 'none' : '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: activeTab === tab.id ? '#000' : '#fff', cursor: 'pointer', fontFamily: "'Syne', sans-serif", textAlign: 'left', transition: 'all 0.2s ease' }}>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{tab.label}</div>
                <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '2px', fontFamily: "'Space Mono', monospace" }}>{tab.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 48px' }}>
        {activeTab === 'charts' && (
          <>
            <div style={{ marginBottom: '32px' }}>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', marginBottom: '12px', textTransform: 'uppercase' }}>Select Week</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {weeks.map(week => (
                  <button key={week} onClick={() => setSelectedWeek(week)} style={{ padding: '12px 24px', background: selectedWeek === week ? 'linear-gradient(135deg, #1db954 0%, #1ed760 100%)' : 'rgba(255,255,255,0.03)', border: selectedWeek === week ? 'none' : '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', color: selectedWeek === week ? '#000' : 'rgba(255,255,255,0.7)', cursor: 'pointer', fontFamily: "'Space Mono', monospace", fontSize: '13px', fontWeight: selectedWeek === week ? 700 : 400, transition: 'all 0.2s ease' }}>{mockWeeklyData[week].weekEnding}</button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
              {Object.entries(majorLabels).map(([label, info]) => (
                <div key={label} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: info.color }} />
                  <p style={{ margin: '0 0 6px 0', color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontFamily: "'Space Mono', monospace", letterSpacing: '1px', textTransform: 'uppercase' }}>{info.abbrev}</p>
                  <p style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: info.color }}>{labelStats[label] || 0}</p>
                  <p style={{ margin: '4px 0 0 0', color: 'rgba(255,255,255,0.3)', fontSize: '10px' }}>artists in top 10</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selectedArtist ? '1fr 420px' : '1fr', gap: '32px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', overflow: 'hidden' }}>
                <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>Weekly Top 10</h2>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', fontFamily: "'Space Mono', monospace" }}>Click artist for details</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '50px 50px 1fr 100px 80px 100px 90px', padding: '12px 28px', borderBottom: '1px solid rgba(255,255,255,0.04)', background: 'rgba(255,255,255,0.02)' }}>
                  {['#', '', 'Artist', 'Streams', 'Δ', 'Masters', 'Type'].map((h, i) => (<span key={i} style={{ fontSize: '9px', fontFamily: "'Space Mono', monospace", color: 'rgba(255,255,255,0.4)', letterSpacing: '1px', textTransform: 'uppercase', textAlign: i > 2 ? 'right' : 'left' }}>{h}</span>))}
                </div>
                <div>
                  {currentData.artists.map((artist, idx) => {
                    const catInfo = ownershipCategories[artist.ownership.dealType];
                    const majorLabel = getMajorLabel(artist.ownership.mastersLabel);
                    const labelInfo = majorLabels[majorLabel];
                    return (
                      <div key={artist.name} className="artist-row" onClick={() => setSelectedArtist(selectedArtist?.name === artist.name ? null : artist)} style={{ display: 'grid', gridTemplateColumns: '50px 50px 1fr 100px 80px 100px 90px', alignItems: 'center', padding: '16px 28px', borderBottom: '1px solid rgba(255,255,255,0.04)', background: selectedArtist?.name === artist.name ? 'rgba(29, 185, 84, 0.08)' : 'transparent', animation: `slideIn 0.4s ease ${idx * 0.05}s both` }}>
                        <span style={{ fontSize: '20px', fontWeight: 800, color: artist.rank <= 3 ? '#1db954' : 'rgba(255,255,255,0.3)', fontFamily: "'Space Mono', monospace" }}>{String(artist.rank).padStart(2, '0')}</span>
                        <span style={{ fontSize: '28px' }}>{artist.image}</span>
                        <div>
                          <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>{artist.name}</p>
                          <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace" }}>{artist.genre}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}><p style={{ margin: 0, fontSize: '14px', fontWeight: 700, fontFamily: "'Space Mono', monospace", color: '#1db954' }}>{formatStreams(artist.streams)}</p></div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
                          {artist.change === 0 ? <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px' }}>—</span> : artist.change > 0 ? <><span style={{ color: '#10b981', fontSize: '12px' }}>▲</span><span style={{ color: '#10b981', fontFamily: "'Space Mono', monospace", fontSize: '12px' }}>{artist.change}</span></> : <><span style={{ color: '#ef4444', fontSize: '12px' }}>▼</span><span style={{ color: '#ef4444', fontFamily: "'Space Mono', monospace", fontSize: '12px' }}>{Math.abs(artist.change)}</span></>}
                        </div>
                        <div style={{ textAlign: 'right' }}><span style={{ fontSize: '9px', fontFamily: "'Space Mono', monospace", padding: '4px 8px', borderRadius: '4px', background: `${labelInfo.color}20`, color: labelInfo.color, fontWeight: 600 }}>{labelInfo.abbrev}</span></div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: catInfo.color, boxShadow: `0 0 8px ${catInfo.color}50` }} />
                          <span style={{ fontSize: '9px', color: catInfo.color, fontFamily: "'Space Mono', monospace" }}>{artist.ownership.dealType === 'self-owned' ? 'SELF' : artist.ownership.dealType === 'independent' ? 'INDIE' : artist.ownership.dealType === 'major-favorable' ? 'PUB ✓' : 'MAJOR'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {selectedArtist && (
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', height: 'fit-content', position: 'sticky', top: '180px', animation: 'fadeIn 0.3s ease' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
                    <span style={{ fontSize: '44px', width: '68px', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(29, 185, 84, 0.1)', borderRadius: '14px' }}>{selectedArtist.image}</span>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{selectedArtist.name}</h3>
                      <p style={{ margin: '4px 0 0 0', color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>{selectedArtist.genre} • #{selectedArtist.rank} This Week</p>
                    </div>
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '9px', fontFamily: "'Space Mono', monospace", letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>Masters Owned By</p>
                    <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: majorLabels[getMajorLabel(selectedArtist.ownership.mastersLabel)].color }}>{selectedArtist.ownership.mastersLabel}</p>
                    <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Distribution: {selectedArtist.ownership.distribution}</p>
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '9px', fontFamily: "'Space Mono', monospace", letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>Publishing</p>
                    <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: selectedArtist.ownership.publishingCompany.toLowerCase().includes('self') ? '#10b981' : 'rgba(255,255,255,0.9)' }}>{selectedArtist.ownership.publishingCompany}</p>
                  </div>
                  <div style={{ background: 'rgba(29, 185, 84, 0.06)', border: '1px solid rgba(29, 185, 84, 0.15)', borderRadius: '10px', padding: '14px' }}>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '9px', fontFamily: "'Space Mono', monospace", letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>Deal Analysis</p>
                    <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)' }}>{selectedArtist.ownership.notes}</p>
                  </div>
                  <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '9px', fontFamily: "'Space Mono', monospace", padding: '6px 10px', borderRadius: '6px', background: ownershipCategories[selectedArtist.ownership.dealType].color + '20', color: ownershipCategories[selectedArtist.ownership.dealType].color }}>{ownershipCategories[selectedArtist.ownership.dealType].label}</span>
                    <span style={{ fontSize: '9px', fontFamily: "'Space Mono', monospace", padding: '6px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.6)' }}>{formatStreams(selectedArtist.monthlyListeners)} monthly</span>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'recommendations' && (
          <>
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 8px 0' }}>Artists Worth Talking To</h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0, maxWidth: '700px', lineHeight: 1.6 }}>These artists have favorable ownership structures, strong momentum, and fewer gatekeepers. Sorted by opportunity score based on ownership flexibility, growth trajectory, and accessibility.</p>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', fontFamily: "'Space Mono', monospace", alignSelf: 'center', marginRight: '8px' }}>Sort by:</span>
              {[{ id: 'opportunityScore', label: 'Opportunity Score' }, { id: 'monthlyListeners', label: 'Listeners' }, { id: 'risk', label: 'Lowest Risk' }].map(sort => (
                <button key={sort.id} onClick={() => setSortBy(sort.id)} style={{ padding: '8px 16px', background: sortBy === sort.id ? 'rgba(29, 185, 84, 0.2)' : 'rgba(255,255,255,0.03)', border: sortBy === sort.id ? '1px solid rgba(29, 185, 84, 0.4)' : '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: sortBy === sort.id ? '#1db954' : 'rgba(255,255,255,0.6)', fontSize: '12px', cursor: 'pointer', fontFamily: "'Space Mono', monospace", transition: 'all 0.2s ease' }}>{sort.label}</button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
              {sortedRecommendations.map((artist, idx) => {
                const catInfo = ownershipCategories[artist.ownership.dealType];
                const majorLabel = getMajorLabel(artist.ownership.mastersLabel);
                const labelInfo = majorLabels[majorLabel];
                return (
                  <div key={artist.name} className="rec-card" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '24px', animation: `fadeIn 0.4s ease ${idx * 0.08}s both` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <span style={{ fontSize: '36px', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${catInfo.color}15`, borderRadius: '12px' }}>{artist.image}</span>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{artist.name}</h3>
                          <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{artist.genre}</p>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '28px', fontWeight: 800, color: artist.opportunityScore >= 90 ? '#10b981' : artist.opportunityScore >= 80 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>{artist.opportunityScore}</div>
                        <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace", letterSpacing: '1px' }}>OPPORTUNITY</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <div><p style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#1db954' }}>{formatStreams(artist.monthlyListeners)}</p><p style={{ margin: 0, fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace" }}>Monthly Listeners</p></div>
                      <div><p style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#10b981' }}>{artist.trend}</p><p style={{ margin: 0, fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace" }}>Growth</p></div>
                      <div><p style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>#{artist.chartPeak}</p><p style={{ margin: 0, fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace" }}>Chart Peak</p></div>
                      <div style={{ marginLeft: 'auto' }}><span style={{ fontSize: '10px', fontFamily: "'Space Mono', monospace", padding: '4px 10px', borderRadius: '6px', background: artist.riskLevel === 'Low' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: artist.riskLevel === 'Low' ? '#10b981' : '#f59e0b' }}>{artist.riskLevel} Risk</span></div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                      <div><p style={{ margin: '0 0 4px 0', fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace", letterSpacing: '1px' }}>MASTERS</p><p style={{ margin: 0, fontSize: '12px', color: labelInfo.color, fontWeight: 500 }}>{artist.ownership.mastersLabel}</p></div>
                      <div><p style={{ margin: '0 0 4px 0', fontSize: '9px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Space Mono', monospace", letterSpacing: '1px' }}>PUBLISHING</p><p style={{ margin: 0, fontSize: '12px', color: artist.ownership.publishingCompany.toLowerCase().includes('self') ? '#10b981' : 'rgba(255,255,255,0.8)', fontWeight: 500 }}>{artist.ownership.publishingCompany}</p></div>
                    </div>
                    <div style={{ background: 'rgba(29, 185, 84, 0.06)', border: '1px solid rgba(29, 185, 84, 0.12)', borderRadius: '10px', padding: '14px', marginBottom: '12px' }}>
                      <p style={{ margin: '0 0 6px 0', fontSize: '9px', color: '#1db954', fontFamily: "'Space Mono', monospace", letterSpacing: '1px', fontWeight: 600 }}>WHY REACH OUT</p>
                      <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>{artist.whyReach}</p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '14px' }}>
                      <p style={{ margin: '0 0 6px 0', fontSize: '9px', color: 'rgba(255,255,255,0.5)', fontFamily: "'Space Mono', monospace", letterSpacing: '1px' }}>CONTACT APPROACH</p>
                      <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.6, color: 'rgba(255,255,255,0.6)' }}>{artist.contactApproach}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '14px' }}>
                      <span style={{ fontSize: '9px', fontFamily: "'Space Mono', monospace", padding: '4px 8px', borderRadius: '4px', background: `${catInfo.color}15`, color: catInfo.color }}>{catInfo.label}</span>
                      <span style={{ fontSize: '9px', fontFamily: "'Space Mono', monospace", padding: '4px 8px', borderRadius: '4px', background: `${labelInfo.color}15`, color: labelInfo.color }}>{labelInfo.abbrev}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div style={{ marginTop: '64px', padding: '24px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Data Sources & Methodology</h3>
          <p style={{ margin: 0, fontSize: '11px', lineHeight: 1.8, color: 'rgba(255,255,255,0.4)' }}>Chart data from Spotify Web API. Ownership from ASCAP, BMI, SESAC, SEC filings (UMG, WMG, Sony), press releases. Opportunity scores: ownership flexibility (40%), growth (30%), accessibility (30%).</p>
        </div>
      </main>
    </div>
  );
}
