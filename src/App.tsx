import React, { useState } from "react";
const data = {
  tekrarSorular: [
    {
      konu: "Üriner sistem taş hastalıkları etyolojisi",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Hiperkalsemi, hipokalsemi, artmış BMI, hayvansal ürün tüketimi - her yıl soruldu",
      tip: "klasik"
    },
    {
      konu: "En sık görülen taş: Kalsiyum oksalat",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Kimyasal analizde en sık taş çeşidi sorusu",
      tip: "klasik"
    },
    {
      konu: "X-ray'de opak taş: Kalsiyum oksalat",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Ürik asit radyolusen, kalsiyum oksalat opak",
      tip: "klasik"
    },
    {
      konu: "Erektil disfonksiyon etyolojisi (Supersaturasyon yer almaz)",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Vasküler, nörojenik, hormonal, kardiyojenik nedenler var; supersaturasyon yok",
      tip: "klasik"
    },
    {
      konu: "Psikojenik erektil disfonksiyon özellikleri",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Başlangıcı yavaş seyirli DEĞİLDİR - hızlı başlar",
      tip: "klasik"
    },
    {
      konu: "ÜSE'de en sık patojen: E.coli",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Her yıl sorulan kesin soru",
      tip: "klasik"
    },
    {
      konu: "Testis torsiyonu",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Ürolojik acil, Phren (-), doppler USG, detorsiyon+fiksasyon",
      tip: "klasik"
    },
    {
      konu: "Prostat kanseri klinik özellikleri",
      tekrar: 5,
      dersler: "Üroloji",
      detay: "Erken dönemde SEMPTOMATİK olabilirler → YANLIŞ (asemptomatik olur)",
      tip: "klasik"
    },
    {
      konu: "Üriner obstrüksiyon ve staz",
      tekrar: 4,
      dersler: "Üroloji",
      detay: "Mesane kompanzasyon fazı, trabeküle mesane, inkompetant VUR",
      tip: "klasik"
    },
    {
      konu: "Mesane kanseri etyolojisi: Sigara #1",
      tekrar: 4,
      dersler: "Üroloji",
      detay: "En önemli etken sigara",
      tip: "klasik"
    },
    {
      konu: "Mesane ortalama hacmi: 400-500 ml",
      tekrar: 4,
      dersler: "Üroloji",
      detay: "Basit ama her yıl sorulan soru",
      tip: "klasik"
    },
    {
      konu: "Mikroskobik hematüri (Kanserle ilişkisizdir → YANLIŞ)",
      tekrar: 4,
      dersler: "Üroloji",
      detay: "Kanserle ilişkili olabilir, sistoskopi/CT ürografi önemli",
      tip: "klasik"
    },
    {
      konu: "Böbrekte 5 cm kitle T evresi: T1b",
      tekrar: 4,
      dersler: "Üroloji",
      detay: "T1a ≤4cm, T1b 4-7cm, T2a 7-10cm",
      tip: "klasik"
    },
    {
      konu: "Primer spermatogenik yetmezlik",
      tekrar: 4,
      dersler: "Üroloji",
      detay: "Maturasyon arresti → FSH düşük DEĞİL; spermatogonia yoksa FSH yükselir",
      tip: "klasik"
    },
    {
      konu: "Gebelikte fizyolojik değişiklikler (%90 pigmentasyon YANLIŞ)",
      tekrar: 5,
      dersler: "Kadın Doğum",
      detay: "Chadwick bulgusu, stria gravidarum %50, ovulasyon durur",
      tip: "klasik"
    },
    {
      konu: "Gebelik komplikasyonları (Monokoryonik monoamniotik)",
      tekrar: 5,
      dersler: "Kadın Doğum",
      detay: "4-8. gün → dikoryonik diamniotik; polihidramnios %16-66 idiopatik",
      tip: "klasik"
    },
    {
      konu: "Puerperal infeksiyon tanımı",
      tekrar: 5,
      dersler: "Kadın Doğum",
      detay: "Postpartum ilk 10 gün içinde, ilk 24 saat dışında, ≥2 kere 38°C → doğru tanım",
      tip: "klasik"
    },
    {
      konu: "Gebelik spesifik bulgusu: β-HCG",
      tekrar: 4,
      dersler: "Kadın Doğum",
      detay: "Serumda β-HCG tespiti gebelik için spesifik",
      tip: "klasik"
    },
    {
      konu: "İç genital organ infeksiyonu tanımı",
      tekrar: 4,
      dersler: "Kadın Doğum",
      detay: "Doğurmuşlarda os externum, doğurmamışlarda os internum üzeri",
      tip: "klasik"
    },
    {
      konu: "Sinsityotrofoblast üretmeyen hormon: Prolaktin",
      tekrar: 5,
      dersler: "Kadın Doğum",
      detay: "Östrojen, progesteron, HCG, HPL → sinsityotrofoblast; Prolaktin → hipofiz",
      tip: "klasik"
    },
    {
      konu: "Uterus pelvis dışına çıkış: 12. hafta",
      tekrar: 4,
      dersler: "Kadın Doğum",
      detay: "Basit bilgi ama tekrar soruluyor",
      tip: "klasik"
    },
    {
      konu: "Vajinit en sık etken: Gardnerella/Candida/Trikomonas",
      tekrar: 4,
      dersler: "Kadın Doğum",
      detay: "En sık üçlü: Gardnerella vajinalis, Candida albicans, Trikomonas vajinalis",
      tip: "klasik"
    },
    {
      konu: "Aile planlaması / Oral kontraseptifler",
      tekrar: 5,
      dersler: "Kadın Doğum",
      detay: "Over+endometrium kanseri koruması, KC hastalığı kontrendike, RIA kuralları",
      tip: "klasik"
    },
    {
      konu: "Cinsel yolla bulaşan hastalıklar (Sifiliz, Gonore, Klamidya)",
      tekrar: 4,
      dersler: "Kadın Doğum",
      detay: "Granuloma inguinale → Call-Exner cisimcikleri DEĞİL (Donovan cisimcikleri)",
      tip: "klasik"
    },
    {
      konu: "HPV ile ilişkili olmayan: Vulva malign melanom",
      tekrar: 5,
      dersler: "Patoloji",
      detay: "Kondiloma, serviks Ca, vajinal neoplazi, servikal adeno → HPV ilişkili",
      tip: "klasik"
    },
    {
      konu: "Malign böbrek tümörleri (En sık berrak hücreli)",
      tekrar: 4,
      dersler: "Patoloji",
      detay: "Gleason DEĞİL Fuhrman; kromofob → Hale's kolloidal demir (+)",
      tip: "klasik"
    },
    {
      konu: "Minimal değişiklik hastalığı (Çocukta nefrotik sendrom)",
      tekrar: 5,
      dersler: "Patoloji / Çocuk",
      detay: "EM'de podosit kaybı, steroide iyi yanıt, kompleman normal",
      tip: "klasik"
    },
    {
      konu: "Diyabet patognomonik: Nodüler glomerüloskleroz",
      tekrar: 4,
      dersler: "Patoloji",
      detay: "Kimmelsteil-Wilson hastalığı",
      tip: "klasik"
    },
    {
      konu: "Hızlı ilerleyen GN: Kresent oluşumu",
      tekrar: 4,
      dersler: "Patoloji",
      detay: "Kötü prognozlu GN → kresent (yarımay) yapıları",
      tip: "klasik"
    },
    {
      konu: "Adenomyozis tanımı",
      tekrar: 4,
      dersler: "Patoloji",
      detay: "Myometriyumda endometriyal gland ve stroma",
      tip: "klasik"
    },
    {
      konu: "Meme kanseri tedavisinde ilaç mekanizmaları",
      tekrar: 5,
      dersler: "Farmakoloji",
      detay: "Tamoksifen: SERM, Fulvestrant: antagonist, Anastrozol: aromataz inh., Eksemestan: YANLIŞ eşleşme soruluyor",
      tip: "klasik"
    },
    {
      konu: "Androjen reseptör blokörü (Finasterid DEĞİL)",
      tekrar: 4,
      dersler: "Farmakoloji",
      detay: "Finasterid = 5α-redüktaz inhibitörü; Flutamid, Bikalutamid = blokör",
      tip: "klasik"
    },
    {
      konu: "Nükleer tıp: DMSA vs DTPA vs MAG3",
      tekrar: 5,
      dersler: "Nükleer Tıp",
      detay: "Statik (parankim): DMSA; Dinamik (fonksiyon): DTPA/MAG3",
      tip: "klasik"
    },
    {
      konu: "Kronik böbrek yetmezliği - kemik mineral metabolizması",
      tekrar: 4,
      dersler: "İç Hastalıkları",
      detay: "FGF-23 artar (AZALIR diye yanıltıyor), Vit D azalır, PTH artar, Ca azalır, P artar",
      tip: "klasik"
    },
    {
      konu: "Asit-baz bozuklukları (kan gazı analizi)",
      tekrar: 5,
      dersler: "İç Hastalıkları / Biyokimya",
      detay: "Metabolik asidoz + respiratuar alkaloz en sık sorulan kombine bozukluk",
      tip: "klasik"
    },
    {
      konu: "Primer hipertansiyon patogenezi",
      tekrar: 4,
      dersler: "İç Hastalıkları",
      detay: "İnsülin direnci, Na duyarlılığı, renal Na atılımında azalma → risk faktörleri",
      tip: "klasik"
    },
    {
      konu: "Adli Tıp: Cinsel saldırı olgusu (5 soru birebir tekrar)",
      tekrar: 4,
      dersler: "Adli Tıp",
      detay: "Cinsel saldırı kit, otopsi, kürtaj haftası (20), metafizyel kırık, livata bulgusu",
      tip: "klasik"
    },
    {
      konu: "Hiponatremi nedenleri ve sınıflandırması",
      tekrar: 4,
      dersler: "İç Hastalıkları",
      detay: "Normovolemik: SIADH, hipotiroidi; primer polidipsi → düşük osmolalite",
      tip: "klasik"
    },
    {
      konu: "Böbrek fonksiyon değerlendirme parametreleri",
      tekrar: 4,
      dersler: "İç Hastalıkları / Biyokimya",
      detay: "BUN, kreatinin, inülin klirensi, kreatinin klirensi, sistatin C, CKD-EPI",
      tip: "klasik"
    },
    {
      konu: "Prostat tümörleri patolojisi (Gleason, periferik zon)",
      tekrar: 4,
      dersler: "Patoloji",
      detay: "Periferik zon, androjen bağımlı, Gleason skorlama, duktus epitelinden DEĞİL asiner",
      tip: "klasik"
    },
  ],
  dersDagilimi: [
    { ders: "Kadın Doğum", ort: 22, renk: "#e74c3c" },
    { ders: "Patoloji", ort: 19, renk: "#9b59b6" },
    { ders: "Üroloji", ort: 17, renk: "#3498db" },
    { ders: "İç Hast. (Nefroloji)", ort: 12, renk: "#2ecc71" },
    { ders: "Çocuk", ort: 9, renk: "#f39c12" },
    { ders: "Biyokimya", ort: 7, renk: "#1abc9c" },
    { ders: "Farmakoloji", ort: 6, renk: "#e67e22" },
    { ders: "Adli Tıp", ort: 5, renk: "#95a5a6" },
    { ders: "Nükleer Tıp", ort: 1, renk: "#34495e" },
  ]
};

export default function KurulAnaliz() {
  const [tab, setTab] = useState("tekrar");
  const [filter, setFilter] = useState("Tümü");

  const dersler = ["Tümü", ...new Set(data.tekrarSorular.map(s => s.dersler))];
  const filtered = filter === "Tümü" ? data.tekrarSorular : data.tekrarSorular.filter(s => s.dersler === filter);
  const sorted = [...filtered].sort((a, b) => b.tekrar - a.tekrar);

  return (
    <div style={{
      fontFamily: "'Crimson Text', 'Georgia', serif",
      background: "linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #0d0d2b 100%)",
      minHeight: "100vh",
      color: "#e8e6e3",
      padding: "0"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, rgba(220,50,50,0.15), rgba(50,50,180,0.15))",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "32px 24px 24px",
        textAlign: "center"
      }}>
        <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#8a8aa0", marginBottom: 8 }}>
          Hatay MKÜ • Dönem III • 2025-2026
        </div>
        <h1 style={{
          fontSize: 28,
          fontWeight: 700,
          margin: "0 0 6px",
          background: "linear-gradient(90deg, #ff6b6b, #a78bfa, #60a5fa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Kurul 6 — Ürogenital Sistem
        </h1>
        <div style={{ fontSize: 13, color: "#7a7a9a" }}>5 Yıllık Sınav Analizi (2020-2025) • Sınav: 18 Mart 2026</div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.2)" }}>
        {[
          { id: "tekrar", label: "🔥 En Çok Çıkan Konular" },
          { id: "dagilim", label: "📊 Ders Dağılımı" },
          { id: "strateji", label: "🎯 Çalışma Stratejisi" }
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: "14px 8px", background: tab === t.id ? "rgba(120,100,255,0.12)" : "transparent",
            border: "none", borderBottom: tab === t.id ? "2px solid #a78bfa" : "2px solid transparent",
            color: tab === t.id ? "#c4b5fd" : "#6b6b8a", cursor: "pointer", fontSize: 13, fontFamily: "inherit",
            transition: "all 0.2s"
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "20px 16px", maxWidth: 800, margin: "0 auto" }}>

        {/* TAB: Tekrar Soruları */}
        {tab === "tekrar" && (
          <div>
            <div style={{
              background: "rgba(255,107,107,0.08)", border: "1px solid rgba(255,107,107,0.2)",
              borderRadius: 10, padding: "14px 16px", marginBottom: 20, fontSize: 13, lineHeight: 1.6
            }}>
              <strong style={{ color: "#ff6b6b" }}>⚡ Kritik Bilgi:</strong> Aşağıdaki konular son 5 yılda <strong>birebir aynı veya çok benzer</strong> şekilde tekrar sorulmuş. Adli Tıp soruları 3 yıldır kelimesi kelimesine aynı!
            </div>

            {/* Filter */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
              {dersler.map(d => (
                <button key={d} onClick={() => setFilter(d)} style={{
                  padding: "6px 12px", borderRadius: 20, border: filter === d ? "1px solid #a78bfa" : "1px solid rgba(255,255,255,0.1)",
                  background: filter === d ? "rgba(167,139,250,0.15)" : "rgba(255,255,255,0.03)",
                  color: filter === d ? "#c4b5fd" : "#8a8aa0", cursor: "pointer", fontSize: 11, fontFamily: "inherit"
                }}>{d}</button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {sorted.map((s, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 10, padding: "14px 16px", transition: "all 0.2s",
                  borderLeft: `3px solid ${s.tekrar >= 5 ? '#ff6b6b' : s.tekrar >= 4 ? '#f59e0b' : '#60a5fa'}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#e8e6e3", marginBottom: 4 }}>{s.konu}</div>
                      <div style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.5 }}>{s.detay}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{
                        fontSize: 20, fontWeight: 700,
                        color: s.tekrar >= 5 ? '#ff6b6b' : s.tekrar >= 4 ? '#f59e0b' : '#60a5fa'
                      }}>{s.tekrar}x</div>
                      <div style={{
                        fontSize: 10, padding: "2px 8px", borderRadius: 10,
                        background: "rgba(255,255,255,0.06)", color: "#8a8aa0", whiteSpace: "nowrap"
                      }}>{s.dersler}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", fontSize: 12, color: "#6b6b8a", marginTop: 16 }}>
              Toplam {sorted.length} adet yüksek frekanslı konu tespit edildi
            </div>
          </div>
        )}

        {/* TAB: Dağılım */}
        {tab === "dagilim" && (
          <div>
            <div style={{
              background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)",
              borderRadius: 10, padding: "14px 16px", marginBottom: 20, fontSize: 13, lineHeight: 1.6
            }}>
              <strong style={{ color: "#60a5fa" }}>📋 Soru Dağılımı:</strong> 100 soruluk sınavda ortalama ders bazlı soru sayıları. Kadın Doğum + Patoloji + Üroloji = sınavın %58'i!
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {data.dersDagilimi.map((d, i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 13, color: "#c4c4d4" }}>{d.ders}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: d.renk }}>~{d.ort} soru</span>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 6, height: 24, overflow: "hidden" }}>
                    <div style={{
                      width: `${d.ort}%`, height: "100%", background: `linear-gradient(90deg, ${d.renk}cc, ${d.renk}66)`,
                      borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, color: "#fff", fontWeight: 600, transition: "width 0.8s ease"
                    }}>
                      %{d.ort}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 24, background: "rgba(255,255,255,0.03)", borderRadius: 10,
              padding: 16, border: "1px solid rgba(255,255,255,0.06)"
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: "#c4b5fd" }}>📌 Sınav Formatı</div>
              <div style={{ fontSize: 13, color: "#9ca3af", lineHeight: 1.8 }}>
                Toplam: 100 soru • Süre: 120 dakika • Tip: Çoktan seçmeli (5 şık)<br/>
                Teorik: %98 • Pratik (İHU): %2<br/>
                Geçme notu: Kurul sınavı ortalaması ≥ 60 puan
              </div>
            </div>
          </div>
        )}

        {/* TAB: Strateji */}
        {tab === "strateji" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{
              background: "linear-gradient(135deg, rgba(220,50,50,0.1), rgba(220,50,50,0.03))",
              border: "1px solid rgba(220,50,50,0.2)", borderRadius: 12, padding: 18
            }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#ff6b6b", marginBottom: 10 }}>1️⃣ Öncelik: Üroloji Klasikleri</div>
              <div style={{ fontSize: 13, color: "#b0b0c0", lineHeight: 1.7 }}>
                Taş hastalıkları, erektil disfonksiyon, testis torsiyonu, mesane kanseri, prostat kanseri, üriner enfeksiyon soruları <strong style={{color:"#ff6b6b"}}>5 yıldır birebir aynı</strong> soruluyor. Bu 15+ soruyu bilmek garanti puan demek.
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(167,139,250,0.1), rgba(167,139,250,0.03))",
              border: "1px solid rgba(167,139,250,0.2)", borderRadius: 12, padding: 18
            }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#a78bfa", marginBottom: 10 }}>2️⃣ Kadın Doğum Tekrar Soruları</div>
              <div style={{ fontSize: 13, color: "#b0b0c0", lineHeight: 1.7 }}>
                Gebelik fizyolojik değişiklikleri, komplikasyonlar, puerperal infeksiyon tanımı, kontrasepsiyon, vajinit etkenleri, CYBH → <strong style={{color:"#a78bfa"}}>her yıl aynı sorular</strong>. Ezberle ve geç.
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(96,165,250,0.1), rgba(96,165,250,0.03))",
              border: "1px solid rgba(96,165,250,0.2)", borderRadius: 12, padding: 18
            }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#60a5fa", marginBottom: 10 }}>3️⃣ Patoloji Vaka Soruları</div>
              <div style={{ fontSize: 13, color: "#b0b0c0", lineHeight: 1.7 }}>
                Minimal change hastalığı, nodüler glomerüloskleroz, kresent GN, berrak hücreli RCC, adenomyozis, HPV ilişkili lezyonlar, meme patolojileri → vaka formatında ama <strong style={{color:"#60a5fa"}}>aynı temalar</strong> dönüyor.
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(46,204,113,0.1), rgba(46,204,113,0.03))",
              border: "1px solid rgba(46,204,113,0.2)", borderRadius: 12, padding: 18
            }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#2ecc71", marginBottom: 10 }}>4️⃣ Nefroloji + Biyokimya</div>
              <div style={{ fontSize: 13, color: "#b0b0c0", lineHeight: 1.7 }}>
                Asit-baz dengesi (kan gazı hesaplama), hiponatremi, kronik böbrek yetmezliği kemik-mineral metabolizması, böbrek fonksiyon testleri, primer HT patogenezi → <strong style={{color:"#2ecc71"}}>hesaplama yapabilen kazanır</strong>.
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(149,165,166,0.1), rgba(149,165,166,0.03))",
              border: "1px solid rgba(149,165,166,0.2)", borderRadius: 12, padding: 18
            }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#95a5a6", marginBottom: 10 }}>5️⃣ Adli Tıp = Bedava 5 Puan</div>
              <div style={{ fontSize: 13, color: "#b0b0c0", lineHeight: 1.7 }}>
                Son 3 yıldır <strong style={{color:"#f59e0b"}}>kelimesi kelimesine aynı 5 soru</strong>: Cinsel saldırı kiti, canlı doğum göstergesi (akciğer havalanması), kürtaj sınırı (20 hafta), metafizyel kırık, livata bulgusu (halka şeklinde ekimoz).
              </div>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12, padding: 18, textAlign: "center"
            }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#f59e0b", marginBottom: 6 }}>~55-60 / 100</div>
              <div style={{ fontSize: 13, color: "#8a8aa0" }}>
                Sadece bu tekrar konularını bilerek toplayabileceğin tahmini minimum puan
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}