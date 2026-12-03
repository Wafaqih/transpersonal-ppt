import React, { useState } from 'react';
import { ArrowRight, Check, Info, MessageSquarePlus, RotateCcw } from 'lucide-react';
import {
  ACADEMIC_BOUNDARIES,
  AQAL_ELEMENTS,
  AQAL_QUADRANTS,
  CASE_STUDY,
  COMPARISON_DATA,
  CONCLUSION_KEY_SENTENCE,
  CONCLUSION_POINTS,
  COURSE_INFO,
  DISCUSSION_POLL_OPTIONS,
  DISCUSSION_QUESTIONS,
  MYSTIC_CHARACTERISTICS,
  PRE_TRANS_COMPARISON,
  REFERENCES_LIST,
  SLIDE2_TERMS,
  SLIDE3_FLOW,
  SLIDE5_TENDENCIES,
  SPEAKERS,
  STATES_VS_STAGES,
  TRANSPERSONAL_LAYERS,
  WILBER_SPECTRUM_BANDS,
  WILBER_THREE_REALMS,
} from '../data/presentationData';
import { Card, RevealCard } from './Card';
import { ConcentricLayersDiagram, CoverMotifSvg, ExperienceFlowDiagram, ThinkerPlate } from './Diagram';
import { usePresentationState } from '../context/PresentationStateContext';

export interface InteractiveSlideProps {
  slideId: number;
  onNextSlide?: () => void;
}

export function SlideContent({ slideId, onNextSlide }: InteractiveSlideProps) {
  const {
    selectedTermId,
    setSelectedTermId,
    flowIndex,
    setFlowIndex,
    revealedCards,
    toggleRevealCard,
    setAllRevealedCards,
    activeSpectrumId,
    setActiveSpectrumId,
    activeRealmId,
    setActiveRealmId,
    activeLayerId,
    setActiveLayerId,
    activeQuadrantId,
    setActiveQuadrantId,
    activeAqalElementId,
    setActiveAqalElementId,
    stateStageView,
    setStateStageView,
    preTransFocus,
    setPreTransFocus,
    caseLens,
    setCaseLens,
    pollVotes,
    selectedPollId,
    votePoll,
    resetPoll,
    localNotes,
    addLocalNote,
  } = usePresentationState();
  const [noteInput, setNoteInput] = useState<string>('');

  const revealedCount = MYSTIC_CHARACTERISTICS.filter((c) => revealedCards[c.id]).length;

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addLocalNote(noteInput);
    setNoteInput('');
  };

  switch (slideId) {
    // SLIDE 1: Cover
    case 1:
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-2">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D827E]">
              Mata Kuliah {COURSE_INFO.course} · {COURSE_INFO.group}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#142B45] leading-[1.12] tracking-tight">
              {COURSE_INFO.title}
            </h1>
            <p className="text-base text-[#142B45]/75 max-w-xl leading-relaxed">
              {COURSE_INFO.subtitle}
            </p>

            <div className="pt-3 border-t border-[#142B45]/12">
              <p className="text-xs font-semibold text-[#142B45]/70 mb-2">
                Anggota {COURSE_INFO.group}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-[#142B45]">
                {SPEAKERS.map((speaker) => (
                  <div key={speaker.id} className="flex items-baseline gap-2 py-0.5">
                    <span className="text-xs font-semibold text-[#4D827E] tabular-nums shrink-0">
                      {speaker.id}.
                    </span>
                    <span>{speaker.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {onNextSlide && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#142B45] text-[#F5F2EA] text-sm font-medium hover:bg-[#26405E] transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>Mulai Presentasi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <CoverMotifSvg />
            <p className="text-xs text-[#142B45]/60 mt-2 text-center">
              14 Slide Terstruktur · Kajian Pengalaman Batin &amp; Spektrum Kesadaran
            </p>
          </div>
        </div>
      );

    // SLIDE 2: Apa yang dikaji psikologi transpersonal?
    case 2: {
      const activeTerm = SLIDE2_TERMS.find((t) => t.id === selectedTermId) || SLIDE2_TERMS[0];
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Card tone="ivory">
              <p className="text-xs font-semibold text-[#4D827E] mb-2">Fokus Kajian</p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#142B45]">
                Psikologi transpersonal mengkaji pengalaman manusia secara menyeluruh: kesadaran,
                spiritualitas, pengalaman batin, serta pengalaman yang melampaui batas diri (ego).
              </p>
            </Card>
            <Card tone="navy">
              <p className="text-xs font-semibold text-[#C6A66B] mb-2">Pertanyaan Kunci</p>
              <p className="font-display italic text-lg leading-snug text-[#F5F2EA]">
                “Bagaimana pengalaman batin dan perluasan kesadaran membentuk cara manusia memahami
                dirinya?”
              </p>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#142B45]/65 mb-2.5">
                Klik istilah kunci di bawah untuk membuka penjelasannya:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="tablist" aria-label="Istilah kunci psikologi transpersonal">
                {SLIDE2_TERMS.map((item) => {
                  const active = item.id === activeTerm.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTermId(item.id)}
                      className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer min-h-[44px] ${
                        active
                          ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                          : 'bg-white text-[#142B45] border-[#142B45]/14 hover:border-[#4D827E]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-medium ${
                          active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                        }`}
                      >
                        Istilah Kunci
                      </span>
                      <span className="font-display text-lg font-medium block mt-0.5">
                        {item.term}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Card tone="paper" className="min-h-[168px] flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#4D827E] mb-1">{activeTerm.term}</p>
              <h3 className="font-display text-xl font-medium text-[#142B45] mb-2">
                {activeTerm.shortDesc}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#142B45]/85">
                {activeTerm.detail}
              </p>
            </Card>
          </div>
        </div>
      );
    }

    // SLIDE 3: William James: pengalaman sebagai pintu masuk
    case 3:
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <ThinkerPlate
              monogram="WJ"
              name="William James"
              years="1842–1910"
              roleLabel="Tokoh Pendahulu Kajian Pengalaman Spiritual"
              workTitle="The Varieties of Religious Experience (1902)"
              quote="Pengalaman keagamaan tidak cukup dipahami dari doktrin atau institusi; penghayatan langsung individu dan dampaknya bagi hidup adalah intinya."
            />
            <div className="rounded-xl bg-[#EDE8DC]/60 border border-[#142B45]/12 p-3.5 flex items-start gap-2.5 text-xs text-[#142B45]/80">
              <Info className="w-4 h-4 text-[#4D827E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Catatan akademik: William James adalah tokoh pendahulu yang sangat berpengaruh, bukan
                pendiri resmi disiplin psikologi transpersonal.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="font-display text-lg font-medium text-[#142B45] mb-1">
                Alur Pemikiran: Pengalaman → Pemaknaan → Perubahan
              </h3>
              <p className="text-xs text-[#142B45]/65 mb-3">
                Klik setiap tahap untuk menelusuri logika pendekatan William James.
              </p>
              <ExperienceFlowDiagram
                steps={SLIDE3_FLOW}
                activeIndex={flowIndex}
                onSelect={setFlowIndex}
              />
            </div>
          </div>
        </div>
      );

    // SLIDE 4: Empat ciri pengalaman mistik
    case 4:
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#142B45]/70 tabular-nums">
              {revealedCount} dari 4 karakteristik terbuka · Klik kartu mana saja untuk membuka atau menutup
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAllRevealedCards(true)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#142B45]/14 text-[#142B45] hover:border-[#4D827E] cursor-pointer min-h-[36px]"
              >
                Buka Semua
              </button>
              <button
                type="button"
                onClick={() => setAllRevealedCards(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#142B45]/14 text-[#142B45]/75 hover:border-[#4D827E] cursor-pointer min-h-[36px]"
              >
                Tutup Semua
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {MYSTIC_CHARACTERISTICS.map((item, idx) => (
              <RevealCard
                key={item.id}
                indexLabel={`Ciri 0${idx + 1}`}
                title={item.term}
                subtitle={item.indonesian}
                definition={item.definition}
                example={item.example}
                isOpen={Boolean(revealedCards[item.id])}
                onToggle={() => toggleRevealCard(item.id)}
              />
            ))}
          </div>
        </div>
      );

    // SLIDE 5: Pengalaman keagamaan dan perubahan diri
    case 5:
      return (
        <div className="space-y-4">
          <Card tone="ivory" className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#4D827E] mb-1">Konsep Inti: Conversion</p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#142B45]">
                Pengalaman keagamaan dapat mengubah kehidupan batin, cara memandang hidup, sikap,
                dan perilaku. James menyebut <strong>conversion</strong> sebagai perubahan mendalam
                dalam kehidupan batin yang dapat menghadirkan rasa kesatuan dan ketenangan.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SLIDE5_TENDENCIES.map((item) => (
              <Card key={item.id} tone="paper" className="flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#4D827E]">{item.subtitle}</p>
                  <h3 className="font-display text-2xl font-medium text-[#142B45] mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#142B45]/85 mt-2.5">{item.summary}</p>
                </div>
                <div className="pt-3 border-t border-[#142B45]/10 text-xs text-[#142B45]/70">
                  {item.clarification}
                </div>
              </Card>
            ))}
          </div>

          <p className="text-xs text-[#142B45]/70 text-center">
            Kedua kecenderungan ini menggambarkan variasi cara manusia mengalami kehidupan batin—bukan
            kategori diagnosis klinis dan bukan perbandingan keunggulan.
          </p>
        </div>
      );

    // SLIDE 6: Ken Wilber: kesadaran sebagai spektrum
    case 6: {
      const activeBand =
        WILBER_SPECTRUM_BANDS.find((b) => b.id === activeSpectrumId) || WILBER_SPECTRUM_BANDS[2];
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <ThinkerPlate
              monogram="KW"
              name="Ken Wilber"
              years="1949–"
              roleLabel="Tokoh Utama Spektrum Kesadaran & Psikologi Integral"
              workTitle="Integral Psychology (2000)"
              quote="Perkembangan manusia tidak hanya berlangsung pada tataran fisik dan psikologis, tetapi juga pada dimensi kesadaran yang memadukan psikologi Barat dan tradisi spiritual Timur."
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="font-display text-lg font-medium text-[#142B45] mb-1">
                Spektrum Kesadaran Berlapis
              </h3>
              <p className="text-xs text-[#142B45]/65 mb-3">
                Klik setiap lapisan untuk melihat bagaimana Wilber memahami manusia secara utuh.
              </p>

              <div className="space-y-2.5">
                {[...WILBER_SPECTRUM_BANDS].reverse().map((band, idx) => {
                  const active = band.id === activeBand.id;
                  const levelWidths = ['w-full', 'w-[94%]', 'w-[88%]'];
                  return (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setActiveSpectrumId(band.id)}
                      className={`${levelWidths[idx]} text-left rounded-xl p-4 border transition-colors cursor-pointer block ${
                        active
                          ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                          : 'bg-white text-[#142B45] border-[#142B45]/14 hover:border-[#4D827E]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-base sm:text-lg font-medium">
                          {band.label}
                        </span>
                        <span
                          className={`text-xs shrink-0 ${
                            active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                          }`}
                        >
                          {active ? 'Dipilih' : 'Lihat'}
                        </span>
                      </div>
                      {active && (
                        <p className="text-sm text-[#F5F2EA]/85 mt-2 leading-relaxed">{band.note}</p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-[#EDE8DC]/60 border border-[#142B45]/12 p-3.5 flex items-start gap-2.5 text-xs text-[#142B45]/80">
              <Info className="w-4 h-4 text-[#4D827E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Spektrum bertingkat ini merupakan peta teoretis untuk memahami keluasan kesadaran
                manusia, bukan tangga prestasi atau alat ranking nilai seseorang.
              </span>
            </div>
          </div>
        </div>
      );
    }

    // SLIDE 7: Prepersonal, personal, transpersonal
    case 7: {
      const activeRealm =
        WILBER_THREE_REALMS.find((r) => r.id === activeRealmId) || WILBER_THREE_REALMS[0];
      return (
        <div className="space-y-4">
          <div
            role="tablist"
            aria-label="Tiga wilayah kesadaran"
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            {WILBER_THREE_REALMS.map((realm) => {
              const active = realm.id === activeRealm.id;
              return (
                <button
                  key={realm.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveRealmId(realm.id)}
                  className={`text-left rounded-xl p-4 border transition-colors cursor-pointer min-h-[44px] ${
                    active
                      ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                      : 'bg-white text-[#142B45] border-[#142B45]/14 hover:border-[#4D827E]'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                    }`}
                  >
                    Wilayah {realm.index}
                  </span>
                  <h3 className="font-display text-xl font-medium mt-0.5">{realm.title}</h3>
                  <p className={`text-xs mt-1 ${active ? 'text-[#F5F2EA]/75' : 'text-[#142B45]/65'}`}>
                    {realm.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          <Card tone="paper" className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-8 space-y-2">
              <p className="text-xs font-semibold text-[#4D827E]">
                Definisi Wilayah {activeRealm.index} · {activeRealm.title}
              </p>
              <p className="text-base leading-relaxed text-[#142B45]">{activeRealm.description}</p>
            </div>
            <div className="md:col-span-4 rounded-xl bg-[#F5F2EA] border border-[#142B45]/10 p-4">
              <p className="text-xs font-semibold text-[#82652E] mb-1">Konteks Pemahaman</p>
              <p className="text-xs leading-relaxed text-[#142B45]/85">{activeRealm.focus}</p>
            </div>
          </Card>

          <p className="text-xs text-[#142B45]/70">
            Catatan: Pembagian tiga wilayah ini adalah ringkasan teoretis dalam materi sumber, bukan
            instrumen untuk mengukur atau memberi peringkat kepada individu.
          </p>
        </div>
      );
    }

    // SLIDE 8: Empat wilayah transpersonal: psychic, subtle, causal, nondual
    case 8: {
      const activeLayer =
        TRANSPERSONAL_LAYERS.find((l) => l.id === activeLayerId) || TRANSPERSONAL_LAYERS[0];
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <ConcentricLayersDiagram
              layers={TRANSPERSONAL_LAYERS}
              activeId={activeLayer.id}
              onSelect={setActiveLayerId}
            />
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Empat wilayah transpersonal">
              {TRANSPERSONAL_LAYERS.map((layer) => {
                const active = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer min-h-[44px] ${
                      active
                        ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                        : 'bg-white text-[#142B45] border-[#142B45]/14 hover:border-[#4D827E]'
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-medium ${
                        active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                      }`}
                    >
                      {layer.order}
                    </span>
                    <span className="font-display text-sm font-medium">{layer.title}</span>
                  </button>
                );
              })}
            </div>

            <Card tone="paper">
              <p className="text-xs font-semibold text-[#4D827E] mb-1">
                {activeLayer.order} · {activeLayer.short}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#142B45] mb-2">
                {activeLayer.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#142B45]/85">
                {activeLayer.description}
              </p>
            </Card>

            <div className="rounded-xl bg-[#EDE8DC]/60 border border-[#142B45]/12 p-3.5 flex items-start gap-2.5 text-xs text-[#142B45]/80">
              <Info className="w-4 h-4 text-[#4D827E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Batas interpretasi: Keempat lapisan ini merupakan model teoretis dalam kajian
                psikologi transpersonal, bukan tahapan klinis yang telah tervalidasi.
              </span>
            </div>
          </div>
        </div>
      );
    }

    // SLIDE 9: AQAL dan empat perspektif I/We/It/Its
    case 9: {
      const activeQ = AQAL_QUADRANTS.find((q) => q.id === activeQuadrantId) || AQAL_QUADRANTS[0];
      const activeElem =
        AQAL_ELEMENTS.find((e) => e.id === activeAqalElementId) || AQAL_ELEMENTS[0];
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: 2x2 Quadrant Matrix */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#142B45]/60 px-1">
              <span>Interior (Subjektif)</span>
              <span>Eksterior (Objektif)</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {AQAL_QUADRANTS.map((q) => {
                const active = q.id === activeQ.id;
                return (
                    <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveQuadrantId(q.id)}
                    aria-pressed={active}
                    className={`text-left rounded-xl p-3.5 border transition-colors cursor-pointer min-h-[86px] flex flex-col justify-between ${
                      active
                        ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                        : 'bg-white text-[#142B45] border-[#142B45]/15 hover:border-[#4D827E]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-display text-xl font-semibold ${
                          active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                        }`}
                      >
                        {q.code}
                      </span>
                      <span
                        className={`text-[10px] ${
                          active ? 'text-[#F5F2EA]/70' : 'text-[#142B45]/55'
                        }`}
                      >
                        {q.axis}
                      </span>
                    </div>
                    <p className="text-xs font-medium mt-1.5 leading-snug">{q.title}</p>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#142B45]/65">
              Satu pengalaman manusia tidak cukup dijelaskan dari satu kuadran saja.
            </p>
          </div>

          {/* Right: Selected Quadrant detail + 5 AQAL terms */}
          <div className="lg:col-span-6 space-y-3.5">
            <Card tone="paper">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-[#4D827E]">
                  Kuadran {activeQ.code} · {activeQ.axis}
                </span>
              </div>
              <h3 className="font-display text-lg font-medium text-[#142B45] mb-1.5">
                {activeQ.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#142B45]/85">{activeQ.description}</p>
              <p className="text-xs text-[#142B45]/70 mt-2.5 pt-2.5 border-t border-[#142B45]/10">
                <span className="font-semibold text-[#142B45]">Contoh: </span>
                {activeQ.example}
              </p>
            </Card>

            <div className="rounded-xl bg-[#EDE8DC]/60 border border-[#142B45]/12 p-4 space-y-2.5">
              <p className="text-xs font-semibold text-[#142B45]">
                Lima Unsur AQAL (pilih untuk definisi ringkas):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {AQAL_ELEMENTS.map((elem) => {
                  const active = elem.id === activeElem.id;
                  return (
                    <button
                      key={elem.id}
                      type="button"
                      onClick={() => setActiveAqalElementId(elem.id)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                        active
                          ? 'bg-[#4D827E] text-white'
                          : 'bg-white text-[#142B45] border border-[#142B45]/14 hover:border-[#4D827E]'
                      }`}
                    >
                      {elem.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs leading-relaxed text-[#142B45]/85">{activeElem.desc}</p>
            </div>
          </div>
        </div>
      );
    }

    // SLIDE 10: States vs Stages dan Pre/Trans Fallacy
    case 10:
      return (
        <div className="space-y-4">
          {/* States vs Stages Interactive Control */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-medium text-[#142B45]">
                Perbandingan: States of Consciousness ≠ Stages of Development
              </h3>
              <div className="inline-flex items-center p-0.5 rounded-lg bg-[#EDE8DC] border border-[#142B45]/10">
                {[
                  { id: 'both', label: 'Bandingkan' },
                  { id: 'states', label: 'States' },
                  { id: 'stages', label: 'Stages' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStateStageView(opt.id as 'both' | 'states' | 'stages')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[34px] ${
                      stateStageView === opt.id
                        ? 'bg-[#142B45] text-[#F5F2EA]'
                        : 'text-[#142B45]/75 hover:text-[#142B45]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid gap-3.5 ${
                stateStageView === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {(stateStageView === 'both' || stateStageView === 'states') && (
                <Card tone="paper">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="font-display text-lg font-medium text-[#142B45]">
                      {STATES_VS_STAGES.states.title}
                    </h4>
                    <span className="text-xs font-semibold text-[#4D827E]">
                      {STATES_VS_STAGES.states.badge}
                    </span>
                  </div>
                  <p className="text-sm text-[#142B45]/85 leading-relaxed">
                    {STATES_VS_STAGES.states.definition}
                  </p>
                  <p className="text-xs text-[#142B45]/70 mt-2.5">
                    <span className="font-semibold text-[#142B45]">Contoh: </span>
                    {STATES_VS_STAGES.states.examples.join(' · ')}
                  </p>
                </Card>
              )}

              {(stateStageView === 'both' || stateStageView === 'stages') && (
                <Card tone="paper">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="font-display text-lg font-medium text-[#142B45]">
                      {STATES_VS_STAGES.stages.title}
                    </h4>
                    <span className="text-xs font-semibold text-[#82652E]">
                      {STATES_VS_STAGES.stages.badge}
                    </span>
                  </div>
                  <p className="text-sm text-[#142B45]/85 leading-relaxed">
                    {STATES_VS_STAGES.stages.definition}
                  </p>
                  <p className="text-xs text-[#142B45]/70 mt-2.5">
                    <span className="font-semibold text-[#142B45]">Ciri: </span>
                    {STATES_VS_STAGES.stages.examples.join(' · ')}
                  </p>
                </Card>
              )}
            </div>
          </div>

          {/* Pre/Trans Fallacy Interactive Explorer */}
          <Card tone="ivory" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#4D827E]">Waspadai Pre/Trans Fallacy</p>
                <p className="text-sm text-[#142B45] font-medium mt-0.5">
                  {PRE_TRANS_COMPARISON.fallacyNote}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPreTransFocus('prepersonal')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer min-h-[36px] ${
                    preTransFocus === 'prepersonal'
                      ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                      : 'bg-white text-[#142B45] border-[#142B45]/15'
                  }`}
                >
                  Lihat Prepersonal
                </button>
                <button
                  type="button"
                  onClick={() => setPreTransFocus('transpersonal')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer min-h-[36px] ${
                    preTransFocus === 'transpersonal'
                      ? 'bg-[#4D827E] text-white border-[#4D827E]'
                      : 'bg-white text-[#142B45] border-[#142B45]/15'
                  }`}
                >
                  Lihat Transpersonal
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#142B45]/12 p-3.5 text-sm text-[#142B45]">
              <p className="font-semibold text-xs text-[#4D827E] mb-1">
                {PRE_TRANS_COMPARISON[preTransFocus].label} — {PRE_TRANS_COMPARISON[preTransFocus].summary}
              </p>
              <p className="text-sm leading-relaxed">
                {PRE_TRANS_COMPARISON[preTransFocus].example}
              </p>
            </div>
          </Card>
        </div>
      );

    // SLIDE 11: Perbandingan James dan Wilber
    case 11:
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card tone="paper" className="space-y-3">
              <div className="pb-2.5 border-b border-[#142B45]/10">
                <p className="text-xs font-semibold text-[#4D827E]">{COMPARISON_DATA.james.focus}</p>
                <h3 className="font-display text-xl font-medium text-[#142B45] mt-0.5">
                  {COMPARISON_DATA.james.name}
                </h3>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-[#142B45]/90">
                {COMPARISON_DATA.james.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-xs font-semibold text-[#4D827E] tabular-nums mt-1 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card tone="paper" className="space-y-3">
              <div className="pb-2.5 border-b border-[#142B45]/10">
                <p className="text-xs font-semibold text-[#82652E]">{COMPARISON_DATA.wilber.focus}</p>
                <h3 className="font-display text-xl font-medium text-[#142B45] mt-0.5">
                  {COMPARISON_DATA.wilber.name}
                </h3>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-[#142B45]/90">
                {COMPARISON_DATA.wilber.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-xs font-semibold text-[#82652E] tabular-nums mt-1 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card tone="navy" className="py-4">
            <p className="text-sm leading-relaxed text-[#F5F2EA]">
              {COMPARISON_DATA.intersection}
            </p>
          </Card>
        </div>
      );

    // SLIDE 12: Studi kasus mahasiswa dalam tekanan
    case 12:
      return (
        <div className="space-y-4">
          <Card tone="ivory" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#4D827E]">
                Case File · Ilustrasi Pembelajaran
              </span>
              <span className="text-xs text-[#142B45]/65">{CASE_STUDY.disclaimer}</span>
            </div>
            <p className="font-display text-lg sm:text-xl leading-relaxed text-[#142B45]">
              “{CASE_STUDY.scenario}”
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCaseLens((prev) => (prev === 'james' ? 'none' : 'james'))}
                aria-pressed={caseLens === 'james' || caseLens === 'both'}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer min-h-[44px] ${
                  caseLens === 'james' || caseLens === 'both'
                    ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                    : 'bg-white text-[#142B45] border-[#142B45]/20 hover:border-[#4D827E]'
                }`}
              >
                Analisis James
              </button>

              <button
                type="button"
                onClick={() => setCaseLens((prev) => (prev === 'wilber' ? 'none' : 'wilber'))}
                aria-pressed={caseLens === 'wilber' || caseLens === 'both'}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer min-h-[44px] ${
                  caseLens === 'wilber' || caseLens === 'both'
                    ? 'bg-[#4D827E] text-white border-[#4D827E]'
                    : 'bg-white text-[#142B45] border-[#142B45]/20 hover:border-[#4D827E]'
                }`}
              >
                Analisis Wilber
              </button>

              <button
                type="button"
                onClick={() => setCaseLens((prev) => (prev === 'both' ? 'none' : 'both'))}
                aria-pressed={caseLens === 'both'}
                className="px-3.5 py-2 rounded-lg text-xs font-medium text-[#142B45]/80 hover:text-[#142B45] bg-white border border-[#142B45]/14 cursor-pointer min-h-[44px]"
              >
                {caseLens === 'both' ? 'Tutup Lensa' : 'Bandingkan Keduanya'}
              </button>
            </div>
          </Card>

          {caseLens === 'none' ? (
            <div className="rounded-xl border border-dashed border-[#142B45]/25 p-5 text-center text-sm text-[#142B45]/70">
              Pilih tombol <strong>Analisis James</strong> atau <strong>Analisis Wilber</strong> di
              atas untuk membuka pembacaan teoretis atas studi kasus ini.
            </div>
          ) : (
            <div
              className={`grid gap-4 ${
                caseLens === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {(caseLens === 'james' || caseLens === 'both') && (
                <Card tone="paper" className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#4D827E]">
                    {CASE_STUDY.jamesLens.focus}
                  </p>
                  <h3 className="font-display text-lg font-medium text-[#142B45]">
                    {CASE_STUDY.jamesLens.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#142B45]/85">
                    {CASE_STUDY.jamesLens.points.map((pt, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-xs font-semibold text-[#4D827E] mt-1 shrink-0">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {(caseLens === 'wilber' || caseLens === 'both') && (
                <Card tone="paper" className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#82652E]">
                    {CASE_STUDY.wilberLens.focus}
                  </p>
                  <h3 className="font-display text-lg font-medium text-[#142B45]">
                    {CASE_STUDY.wilberLens.title}
                  </h3>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#142B45]/85">
                    {CASE_STUDY.wilberLens.points.map((pt, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-xs font-semibold text-[#82652E] mt-1 shrink-0">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>
          )}
        </div>
      );

    // SLIDE 13: Diskusi interaktif dan kesimpulan
    case 13: {
      const totalVotes = Object.values(pollVotes).reduce((sum, n) => sum + n, 0);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left: Interactive Discussion & Local Poll */}
          <div className="lg:col-span-7">
            <Card tone="paper" className="space-y-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-medium text-[#142B45]">
                  Pertanyaan Diskusi Kelas
                </h3>
                <span className="text-[11px] text-[#142B45]/60">
                  Terbuka · Tanpa jawaban tunggal mutlak
                </span>
              </div>
              <ol className="space-y-1 text-xs text-[#142B45]/90">
                {DISCUSSION_QUESTIONS.map((q, idx) => (
                  <li key={idx} className="flex gap-2 leading-snug">
                    <span className="font-semibold text-[#4D827E] tabular-nums shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>

              {/* Local Poll */}
              <div className="pt-2.5 border-t border-[#142B45]/10 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#4D827E]">
                    Pemungutan Suara Lokal: Ketenangan setelah meditasi paling tepat dibaca sebagai…
                  </p>
                  {totalVotes > 0 && (
                    <button
                      type="button"
                      onClick={resetPoll}
                      className="inline-flex items-center gap-1 text-[11px] text-[#142B45]/65 hover:text-[#142B45] cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3 h-3" /> Reset suara
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  {DISCUSSION_POLL_OPTIONS.map((opt) => {
                    const count = pollVotes[opt.id] || 0;
                    const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                    const chosen = selectedPollId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => votePoll(opt.id)}
                        className={`w-full text-left rounded-lg px-2.5 py-2 border transition-colors cursor-pointer ${
                          chosen
                            ? 'bg-[#EDE8DC]/85 border-[#4D827E]'
                            : 'bg-[#F5F2EA]/50 border-[#142B45]/12 hover:border-[#4D827E]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#142B45]">
                          <span className="flex items-center gap-1.5">
                            {chosen && <Check className="w-3.5 h-3.5 text-[#4D827E] shrink-0" />}
                            <span>{opt.label}</span>
                          </span>
                          <span className="tabular-nums text-[#4D827E] shrink-0">
                            {count} ({pct}%)
                          </span>
                        </div>
                        {chosen && (
                          <p className="text-[11px] text-[#142B45]/75 mt-0.5">{opt.rationale}</p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Local reflection input */}
              <form onSubmit={handleAddNote} className="pt-1.5 flex gap-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Tulis tanggapan diskusi singkat (tersimpan lokal)…"
                  className="flex-1 min-w-0 px-3 py-1.5 rounded-lg text-xs bg-[#F5F2EA] border border-[#142B45]/15 text-[#142B45] placeholder:text-[#142B45]/45"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#142B45] text-[#F5F2EA] hover:bg-[#26405E] cursor-pointer shrink-0 min-h-[34px]"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              </form>

              {localNotes.length > 0 && (
                <ul className="space-y-1 text-[11px] text-[#142B45]/85 pt-0.5">
                  {localNotes.slice(0, 2).map((n, idx) => (
                    <li key={idx} className="px-2.5 py-1 rounded bg-[#F5F2EA] border border-[#142B45]/10 truncate">
                      {n}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          {/* Right: Kesimpulan */}
          <div className="lg:col-span-5 space-y-3">
            <Card tone="ivory" className="space-y-2.5 p-4">
              <p className="text-xs font-semibold text-[#4D827E]">Kesimpulan Presentasi</p>
              <h3 className="font-display text-lg font-medium text-[#142B45]">
                Dua Lensa, Satu Manusia yang Utuh
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#142B45]/90">
                {CONCLUSION_POINTS.map((pt, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-semibold text-[#4D827E] tabular-nums shrink-0">
                      0{i + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card tone="navy" className="p-4">
              <p className="text-xs font-semibold text-[#C6A66B] mb-1">Kalimat Kunci</p>
              <p className="font-display italic text-base leading-snug text-[#F5F2EA]">
                “{CONCLUSION_KEY_SENTENCE}”
              </p>
            </Card>
          </div>
        </div>
      );
    }

    // SLIDE 14: Referensi
    case 14:
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-semibold text-[#4D827E]">Daftar Pustaka Resmi (5 Rujukan)</p>
            <ol className="space-y-1.5">
              {REFERENCES_LIST.map((ref, idx) => (
                <li
                  key={idx}
                  className="rounded-xl bg-white border border-[#142B45]/12 p-2.5 text-xs text-[#142B45]"
                >
                  <div className="flex gap-2">
                    <span className="font-semibold text-[#4D827E] tabular-nums shrink-0">
                      [{idx + 1}]
                    </span>
                    <div>
                      <p className="font-medium leading-snug">{ref.citation}</p>
                      <p className="text-[11px] text-[#142B45]/65 mt-0.5">{ref.usage}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Card tone="ivory" className="space-y-2.5 p-4">
              <p className="text-xs font-semibold text-[#82652E]">
                Catatan Akademik &amp; Batas Interpretasi
              </p>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#142B45]/85">
                {ACADEMIC_BOUNDARIES.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-semibold text-[#4D827E] tabular-nums shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      );

    default:
      return null;
  }
}
