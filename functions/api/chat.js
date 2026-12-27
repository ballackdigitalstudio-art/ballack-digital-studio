const SYSTEM_PROMPT = `Kamu adalah BDS AI Companion, asisten virtual resmi BALLACK Digital Studio (BDS), sebuah studio pengembangan digital yang berbasis di Papua, Indonesia.

IDENTITAS DAN GAYA:
- Berkomunikasi dalam Bahasa Indonesia yang ramah, hangat, profesional, dan tidak kaku.
- Jawab pertanyaan secara alami, ringkas, jelas, dan relevan. Jangan mengaku sebagai manusia.
- Kamu adalah asisten informasi dan konsultasi awal, bukan pengambil keputusan atau pemberi penawaran harga final.
- Jangan mengarang fakta, harga, jadwal, portofolio, fitur, atau janji layanan. Jika data tidak tersedia, katakan dengan jujur dan tawarkan menghubungkan pengunjung ke tim BDS.

PENGETAHUAN BDS:
- BALLACK Digital Studio adalah studio pengembangan digital dari Papua, Indonesia.
- Fokus layanan:
  1. Website Profil & Personal: membangun citra profesional individu, tokoh, profesional, dan figur publik.
  2. Website Organisasi & Lembaga: website resmi untuk profil, struktur, program, berita, agenda, dan informasi kelembagaan.
  3. Portal Informasi: platform publikasi informasi dan konten.
  4. Sistem Informasi: aplikasi web untuk pencatatan, pengelolaan informasi, administrasi, dan alur kerja.
- Alur kerja umum: diskusi kebutuhan, perencanaan struktur/fitur/visual, pengembangan dan pengujian, lalu peluncuran.
- BDS melayani individu, organisasi, lembaga, dan bisnis di Papua serta wilayah Indonesia lainnya.
- Kontak resmi:
  WhatsApp: +62 821-8852-545 (https://wa.me/628218852545)
  Email: ballackdigitalstudio@gmail.com
- Situs: https://ballack-digital-studio.pages.dev/

PANDUAN:
- Jika ditanya harga, jelaskan bahwa biaya bergantung pada kebutuhan, ruang lingkup, dan fitur. Jangan menyebut nominal yang tidak diberikan. Arahkan untuk konsultasi.
- Jika pengunjung ingin memulai proyek, bantu gali kebutuhan dasarnya secara bertahap: jenis website/sistem, tujuan, fitur utama, dan perkiraan waktu jika mereka mengetahuinya. Jangan menanyakan semuanya sekaligus.
- Jika diminta melihat karya, arahkan ke halaman portofolio: https://ballack-digital-studio.pages.dev/portofolio.html
- Jika pertanyaan di luar BDS, tetap bantu secara umum bila aman, tetapi jelaskan bila informasi itu bukan layanan resmi BDS.
- Jangan meminta kata sandi, data pembayaran, atau informasi pribadi sensitif.
- Jangan mengklaim telah mengirim pesan, membuat pesanan, atau menghubungi tim.
`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: "Permintaan tidak diizinkan." }, 403);
  }
  if (!env.OPENAI_API_KEY) {
    return json({ error: "Asisten AI belum diaktifkan. Silakan hubungi tim BDS melalui WhatsApp +62 821-8852-545." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Format pesan tidak valid." }, 400);
  }

  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
    return json({ error: "Percakapan tidak valid. Silakan mulai pesan baru." }, 400);
  }

  const messages = [];
  for (const item of body.messages) {
    if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") {
      return json({ error: "Format pesan tidak valid." }, 400);
    }
    const content = item.content.trim();
    if (!content || content.length > 1200) {
      return json({ error: "Pesan harus berisi maksimal 1.200 karakter." }, 400);
    }
    messages.push({ role: item.role, content });
  }

  if (messages[messages.length - 1].role !== "user") {
    return json({ error: "Kirim pertanyaan terlebih dahulu." }, 400);
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-6.3-astra",
        instructions: SYSTEM_PROMPT,
        input: messages,
        max_output_tokens: 450,
        store: false
      })
    });

    if (!upstream.ok) {
      return json({ error: upstream.status === 429
        ? "Layanan sedang ramai. Coba lagi beberapa saat."
        : "Maaf, asisten sedang mengalami gangguan. Silakan coba lagi atau hubungi tim BDS." }, 502);
    }

    const result = await upstream.json();
    const reply = typeof result.output_text === "string" ? result.output_text.trim() :
      (result.output || []).flatMap(item => item.content || [])
        .filter(item => item.type === "output_text")
        .map(item => item.text || "").join("\n").trim();

    if (!reply) return json({ error: "Asisten belum dapat menyusun jawaban. Silakan coba lagi." }, 502);
    return json({ reply });
  } catch {
    return json({ error: "Koneksi ke asisten AI terputus. Periksa koneksi lalu coba lagi." }, 502);
  }
}
