import React, { useState, useEffect } from 'react';
import { Smartphone, Sparkles, Copy, Check, Download, MessageCircle, ShieldCheck, Clock, Gift, Store } from 'lucide-react';

const PRESETS = [
  {
    id: 'iphone',
    label: 'Promo iPhone KTP',
    productName: 'iPhone 15 Pro Max Resmi iBox',
    variant: '256 GB • Natural Titanium',
    installment: 'Rp 850.000 / bulan',
    normalPrice: 'Rp 21.999.000',
    promoPrice: 'Rp 19.499.000',
    bonus: 'Gratis Tempered Glass, Softcase Premium, & Adapter 20W',
    headline: 'Bawa Pulang iPhone 15 Pro Max Resmi iBox Tanpa Kartu Kredit! Cukup KTP, Proses ACC 3 Menit',
    description: 'Unit 100% baru & segel resmi iBox. Syarat pengajuan kredit super mudah cukup KTP asli tanpa survey ribet, bisa langsung bawa pulang unit hari ini.',
    benefits: [
      'Unit 100% Baru & Segel Resmi iBox (Bukan Refurbish)',
      'Syarat Kredit Mudah: Cukup KTP Asli, ACC 3 Menit',
      'Gratis Pindah Data & Buat Apple ID Sampai Siap Pakai',
      'Bisa Bayar di Tempat (COD) atau Cek Unit Langsung di Konter'
    ]
  },
  {
    id: 'gaming',
    label: 'Android Gaming 5G',
    productName: 'Samsung Galaxy A55 5G',
    variant: '8/256 GB • Awesome Iceblue',
    installment: 'Rp 420.000 / bulan',
    normalPrice: 'Rp 6.499.000',
    promoPrice: 'Rp 5.799.000',
    bonus: 'Gratis Cooling Fan Gaming, Antigores, & Kartu Perdana Kuota 50GB',
    headline: 'HP Gaming 5G Layar Super AMOLED 120Hz! Cicilan Ringan Mulai 400 Ribuan Tanpa Kartu Kredit',
    description: 'Performa kencang anti lag buat main game berat seharian, kamera jernih OIS, dan tahan air IP67. Pengajuan kredit kilat cukup KTP.',
    benefits: [
      'Garansi Resmi SEIN 1 Tahun Full',
      'Cicilan Ringan Mulai Rp 420 Ribuan / Bulan',
      'Gratis Ongkir & COD Area Kota / Cek Unit di Toko',
      'Bonus Aksesoris Lengkap Tanpa Diundi'
    ]
  },
  {
    id: 'battery',
    label: 'HP Baterai Badak',
    productName: 'Redmi Note 13 Pro 5G',
    variant: '12/256 GB • Midnight Black',
    installment: 'Rp 350.000 / bulan',
    normalPrice: 'Rp 4.799.000',
    promoPrice: 'Rp 4.299.000',
    bonus: 'Gratis TWS Bluetooth, Softcase, & Antigores Terpasang',
    headline: 'RAM 12GB Kamera 200MP OIS! Kredit Tanpa Kartu Kredit Cukup KTP Langsung Cair Hari Ini',
    description: 'Cocok buat kerja, ojol, maupun konten kreator. Fast charging 67W penuh dalam sekejap dengan baterai awet seharian.',
    benefits: [
      'RAM Lega 12/256GB Multitasking Super Lancar',
      'Proses ACC Kredit 3 Menit Cukup KTP Asli',
      'Bisa Tukar Tambah HP Lama Anda dengan Harga Tinggi',
      'Garansi Resmi Xiaomi Indonesia'
    ]
  }
];

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [salesName, setSalesName] = useState('Andi');
  const [waNumber, setWaNumber] = useState('6281234567890');
  const [storeName, setStoreName] = useState('Berkah Cell');
  const [productName, setProductName] = useState(PRESETS[0].productName);
  const [variant, setVariant] = useState(PRESETS[0].variant);
  const [installment, setInstallment] = useState(PRESETS[0].installment);
  const [normalPrice, setNormalPrice] = useState(PRESETS[0].normalPrice);
  const [promoPrice, setPromoPrice] = useState(PRESETS[0].promoPrice);
  const [bonus, setBonus] = useState(PRESETS[0].bonus);
  const [headline, setHeadline] = useState(PRESETS[0].headline);
  const [description, setDescription] = useState(PRESETS[0].description);
  const [benefits, setBenefits] = useState(PRESETS[0].benefits);
  const [copiedType, setCopiedType] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(9850);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 9850));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h} Jam : ${m} Mnt : ${s} Dtk`;
  };

  const applyPreset = (preset) => {
    setSelectedPreset(preset);
    setProductName(preset.productName);
    setVariant(preset.variant);
    setInstallment(preset.installment);
    setNormalPrice(preset.normalPrice);
    setPromoPrice(preset.promoPrice);
    setBonus(preset.bonus);
    setHeadline(preset.headline);
    setDescription(preset.description);
    setBenefits(preset.benefits);
  };

  const waMessage = encodeURIComponent(
    `Halo Kak ${salesName} (${storeName}), saya lihat promo ${productName} (${variant}) di Facebook. Boleh minta info stok dan simulasi cicilannya?`
  );
  const waLink = `https://wa.me/${waNumber.replace(/[^0-9]/g, '')}?text=${waMessage}`;

  const fbCaptions = {
    hard: `🔥 PROMO KREDIT HP TANPA KARTU KREDIT! 🔥\n\nReady stok ${productName} (${variant})!\n✅ Cicilan ringan mulai ${installment}\n✅ Syarat cukup KTP asli, proses ACC cuma 3 menit\n✅ Harga Cash Promo: ${promoPrice} (Normal ${normalPrice})\n🎁 BONUS: ${bonus}\n\nUnit terbatas! Langsung chat WA ${salesName} (${storeName}):\n👉 ${waLink}`,
    soft: `Lagi cari HP baru tapi sayang kalau tabungan langsung kepotong semua? Tenang, di ${storeName} sekarang bisa bawa pulang ${productName} (${variant}) cukup pakai KTP aja! ✨\n\nCicilan mulai ${installment}, unit 100% baru & bergaransi resmi. Plus dapat ${bonus}.\n\nTanya-tanya simulasi cicilan gratis dulu ke Kak ${salesName} di WA:\n👉 ${waLink}`,
    short: `READY ${productName} (${variant})! Cicilan mulai ${installment}, syarat cukup KTP ACC 3 menit. Bonus: ${bonus}. Info stok WA ${salesName} (${storeName}): ${waLink}`
  };

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedType(key);
    setTimeout(() => setCopiedType(''), 2000);
  };

  const downloadHtml = () => {
    const htmlContent = `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Promo ${productName} - ${storeName}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-100 text-slate-900 pb-24">
  <div class="max-w-md mx-auto bg-white min-h-screen shadow-lg">
    <div class="bg-red-600 text-white text-center text-xs font-bold py-2 px-3">
      ⚡ PROMO HARI INI! Sisa 3 Unit - ACC Kredit 3 Menit Cukup KTP
    </div>
    <div class="p-5 space-y-4">
      <span class="inline-block bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
        GARANSI RESMI • BISA COD / KREDIT KTP
      </span>
      <h1 class="text-xl font-extrabold leading-snug">${headline}</h1>
      <p class="text-sm text-slate-600">${description}</p>
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
        <div class="text-xs text-slate-500">Varian: <strong class="text-slate-800">${variant}</strong></div>
        <div class="text-sm font-semibold text-blue-600">Cicilan Mulai: ${installment}</div>
        <div class="text-xs text-slate-400 line-through">Harga Normal: ${normalPrice}</div>
        <div class="text-2xl font-black text-emerald-600">${promoPrice}</div>
      </div>
      <div class="space-y-2">
        <h2 class="font-bold text-sm">✅ KENAPA BELI DI ${storeName.toUpperCase()}?</h2>
        <ul class="text-sm space-y-1.5 text-slate-700">
          ${benefits.map((b) => `<li>• ${b}</li>`).join('')}
        </ul>
      </div>
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-sm">
        <strong>🎁 BONUS PEMBELIAN HARI INI:</strong><br/>${bonus}
      </div>
      <div class="text-xs text-slate-500 pt-2 border-t">
        🏪 Dilayani oleh: <strong>${salesName}</strong> (Sales Resmi ${storeName})
      </div>
    </div>
    <div class="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-3 bg-white border-t">
      <a href="${waLink}" target="_blank" class="block w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center font-bold py-3.5 rounded-xl shadow-lg">
        🟢 TANYA STOK & SIMULASI CICILAN VIA WA
      </a>
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `promo-${productName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Panel Editor Sales */}
        <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-5">
          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-600 text-white p-2 rounded-xl">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-slate-900">SalesPageKilat — Konter HP</h1>
                <p className="text-xs text-slate-500">Pilih tipe HP, isi data sales, langsung siap iklan FB</p>
              </div>
            </div>
            <button
              onClick={downloadHtml}
              className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
            >
              <Download className="w-4 h-4" /> Download HTML
            </button>
          </div>

          {/* Preset Cepat */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">1. Pilih Template HP Cepat</label>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition ${
                    selectedPreset.id === preset.id
                      ? 'bg-blue-50 border-blue-600 text-blue-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Data Sales */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Sales</label>
              <input value={salesName} onChange={(e) => setSalesName(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">No. WA (628xxx)</label>
              <input value={waNumber} onChange={(e) => setWaNumber(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Konter</label>
              <input value={storeName} onChange={(e) => setStoreName(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
          </div>

          {/* Detail Unit & Harga */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Tipe HP</label>
              <input value={productName} onChange={(e) => setProductName(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Varian RAM/ROM & Warna</label>
              <input value={variant} onChange={(e) => setVariant(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Cicilan Mulai / Bulan</label>
              <input value={installment} onChange={(e) => setInstallment(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Harga Cash Promo</label>
              <input value={promoPrice} onChange={(e) => setPromoPrice(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Bonus Pembelian</label>
            <input value={bonus} onChange={(e) => setBonus(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
          </div>

          {/* Caption Iklan FB */}
          <div className="space-y-3 pt-2 border-t">
            <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
              <Sparkles className="w-4 h-4 text-blue-600" /> Caption Iklan Facebook Siap Copas
            </div>
            {[
              { key: 'hard', title: 'Gaya Hard Selling (Promo Cicilan & KTP)', text: fbCaptions.hard },
              { key: 'soft', title: 'Gaya Soft Selling (Edukasi & Ramah)', text: fbCaptions.soft },
              { key: 'short', title: 'Gaya Singkat (FB Marketplace / Reels)', text: fbCaptions.short }
            ].map((item) => (
              <div key={item.key} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-700">{item.title}</span>
                  <button
                    onClick={() => handleCopy(item.key, item.text)}
                    className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                  >
                    {copiedType === item.key ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedType === item.key ? 'Tersalin!' : 'Salin'}
                  </button>
                </div>
                <pre className="text-xs text-slate-600 whitespace-pre-wrap font-sans">{item.text}</pre>
              </div>
            ))}
          </div>
        </div>

        {/* Live Preview HP */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[390px] bg-white rounded-[2rem] shadow-xl border-4 border-slate-800 overflow-hidden flex flex-col">
            <div className="bg-red-600 text-white text-center text-xs font-bold py-2 px-3">
              ⚡ PROMO HARI INI! Sisa 3 Unit - ACC Kredit 3 Menit
            </div>
            <div className="p-4 space-y-4 flex-1 overflow-y-auto">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full w-fit">
                <ShieldCheck className="w-3.5 h-3.5" /> GARANSI RESMI • BISA COD / KREDIT KTP
              </div>
              <h2 className="text-lg font-extrabold leading-snug text-slate-900">{headline}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{description}</p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5">
                <div className="text-xs text-slate-500">Varian: <strong className="text-slate-800">{variant}</strong></div>
                <div className="text-sm font-bold text-blue-600">Cicilan Mulai: {installment}</div>
                <div className="text-xs text-slate-400 line-through">Harga Normal: {normalPrice}</div>
                <div className="text-2xl font-black text-emerald-600">{promoPrice}</div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-orange-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Berakhir dalam:
                </span>
                <span className="font-mono font-bold text-orange-700">{formatTime(secondsLeft)}</span>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-extrabold uppercase text-slate-800">Kenapa Beli di {storeName}?</div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
                <div className="font-bold flex items-center gap-1 mb-0.5">
                  <Gift className="w-3.5 h-3.5" /> BONUS PEMBELIAN HARI INI:
                </div>
                {bonus}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t">
                <Store className="w-4 h-4 text-slate-400" />
                <span>Dilayani oleh: <strong className="text-slate-700">{salesName}</strong> ({storeName})</span>
              </div>
            </div>

            <div className="p-3 bg-white border-t">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-xl shadow-md"
              >
                <MessageCircle className="w-4 h-4" /> TANYA STOK & CICILAN VIA WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
