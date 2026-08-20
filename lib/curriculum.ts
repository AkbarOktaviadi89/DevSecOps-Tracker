// Kurikulum DevSecOps — bedah lengkap tiap fase, task, dan link materi.
export type Resource = { label: string; url: string; free: boolean };
export type Task = { id: string; title: string; detail: string; resources: Resource[] };
export type Topic = { id: string; name: string; why: string; tasks: Task[] };
export type Milestone = { summary: string; criteria: string[] };
export type Phase = {
  id: string; order: number; code: string; name: string; months: string;
  goal: string; pillars: string[]; topics: Topic[]; milestone: Milestone;
};

export const OWNER = {
  name: "Akbar",
  target: "DevSecOps / AppSec Engineer di fintech atau bank digital",
  assets: ["CEH", "CTIA", "MTCRE", "MTCNA", "PHP/Laravel", "SysAdmin VPS", "Networking"]
};

export const PHASES: Phase[] = [
  {
    id: "fase-0", order: 0, code: "F0", name: "Fondasi & DevSecOps Mindset", months: "Bulan 1–2",
    goal: "Bangun kerangka berpikir shift-left, rapikan positioning profesional, dan mulai melamar ke posisi yang pintunya sudah terbuka — jangan tunggu 'siap 100%', karena belajar dan melamar berjalan paralel.",
    pillars: ["Mindset", "Positioning"],
    topics: [
      {
        id: "f0-sdlc", name: "SDLC & titik masuk security",
        why: "Inti DevSecOps adalah menyisipkan kontrol security di setiap tahap SDLC (shift-left), bukan menambalnya di akhir lewat pentest sesaat sebelum rilis. Kalau peta ini belum ada di kepalamu, semua tool yang kamu pelajari nanti (SAST, DAST, SCA, dst) akan terasa seperti daftar akronim acak tanpa konteks kapan dan kenapa dipakai. Pahami dulu gambaran besarnya di sini, baru masuk ke detail tiap tool di fase-fase berikutnya.",
        tasks: [
          { id: "f0-sdlc-1", title: "Pahami tiap tahap SDLC dan kontrol security-nya",
            detail: "Design → Code → Build → Test → Deploy → Runtime. Untuk tiap tahap, catat minimal 1 kontrol security relevan dan contoh konkretnya: threat modeling & security requirement di Design, secure coding & code review di Code, dependency/secret scan di Build, SAST/DAST di Test, image scan & IaC scan sebelum Deploy, monitoring/WAF/runtime protection di Runtime. Buat 1 diagram sendiri (boleh di draw.io atau kertas) — proses membuatnya lebih penting daripada hasilnya.",
            resources: [
              { label: "OWASP DevSecOps Guideline", url: "https://owasp.org/www-project-devsecops-guideline/", free: true },
              { label: "OWASP DevSecOps Maturity Model (DSOMM)", url: "https://owasp.org/www-project-devsecops-maturity-model/", free: true },
              { label: "OWASP SAMM (Software Assurance Maturity Model)", url: "https://owaspsamm.org/", free: true },
              { label: "NIST Secure Software Development Framework (SSDF)", url: "https://csrc.nist.gov/Projects/ssdf", free: true }
            ] },
          { id: "f0-sdlc-2", title: "Kuasai OWASP Top 10 di level kode",
            detail: "Jangan hafal daftar peringkat — pahami tiap kelas bug di konteks kode PHP/Laravel yang sudah kamu kenal, karena itu jalan tercepat untuk 'melihat' bug saat membaca kode orang lain. Untuk tiap kelas (Broken Access Control, Injection, dst): tulis 1 cuplikan kode rentan dari pengalamanmu sendiri atau lab, jelaskan kenapa rentan dalam 2-3 kalimat, lalu tulis versi amannya. Kumpulkan semua di 1 repo referensi pribadi — modal langsung untuk case study di Fase 4.",
            resources: [
              { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", free: true },
              { label: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", free: true },
              { label: "OWASP Top 10 — A03:2021 Injection (contoh detail per kategori)", url: "https://owasp.org/Top10/A03_2021-Injection/", free: true },
              { label: "Laravel Security (docs resmi)", url: "https://laravel.com/docs/security", free: true }
            ] },
          { id: "f0-sdlc-3", title: "Threat modeling dasar (STRIDE)",
            detail: "Latih berpikir 'apa yang bisa disalahgunakan orang lain dari fitur ini' sebelum kode ditulis — ini mindset yang membedakan defender dari sekadar developer. Ambil 1 fitur nyata dari project Laravel-mu (login, upload file, atau transfer saldo), lalu jalankan STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) satu per satu. Tulis minimal 1 ancaman kredibel per kategori beserta mitigasinya, simpan sebagai dokumen 1-2 halaman.",
            resources: [
              { label: "OWASP Threat Modeling", url: "https://owasp.org/www-community/Threat_Modeling", free: true },
              { label: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard/", free: true },
              { label: "OWASP Threat Modeling Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html", free: true },
              { label: "Microsoft Threat Modeling Tool", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool", free: true }
            ] }
        ]
      },
      {
        id: "f0-git", name: "Git workflow profesional",
        why: "DevSecOps hidup di dalam Git & pull request — hampir semua security gate yang akan kamu bangun (SAST, dependency scan, dst) dipasang sebagai check di PR, bukan dijalankan manual. Kalau branching & review flow-mu masih berantakan, kamu akan kesulitan memahami di mana sebetulnya sebuah gate 'memblokir' proses.",
        tasks: [
          { id: "f0-git-1", title: "Kuasai branching, PR, dan code review flow",
            detail: "Praktikkan feature branch → PR → review → merge di repo latihan (boleh solo project, minta AI atau teman review). Biasakan commit message mengikuti Conventional Commits, tulis PR description yang menjelaskan 'apa & kenapa', dan coba fitur branch protection (require review, require status check) di GitHub — ini persis mekanisme yang dipakai security gate nanti untuk memblokir merge.",
            resources: [
              { label: "GitHub Flow", url: "https://docs.github.com/en/get-started/using-github/github-flow", free: true },
              { label: "Conventional Commits", url: "https://www.conventionalcommits.org/", free: true },
              { label: "Pro Git Book (gratis, resmi)", url: "https://git-scm.com/book/en/v2", free: true },
              { label: "GitHub Docs — About protected branches", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches", free: true }
            ] }
        ]
      },
      {
        id: "f0-brand", name: "Positioning & lamaran paralel",
        why: "Recruiter security di Indonesia banyak yang scan GitHub & LinkedIn sebelum baca CV, terutama untuk role yang minta 'bukti kemampuan' seperti AppSec/DevSecOps. Jangan tunggu sampai 'merasa siap' — proses belajar dan proses melamar harus jalan bersamaan, karena interview justru mempercepat belajar lewat feedback nyata dari pasar.",
        tasks: [
          { id: "f0-brand-1", title: "Rapikan GitHub + blog teknis",
            detail: "Buat 1 writeup/minggu: analisis kerentanan dari lab (Juice Shop/DVWA/PortSwigger), setup 1 security tool, atau ringkasan belajar. Bukti > sertifikat di DevSecOps — recruiter lebih percaya repo & tulisan yang menunjukkan proses berpikirmu dibanding daftar sertifikat. Konsisten lebih penting daripada panjang: 1 writeup pendek tapi rutin tiap minggu jauh lebih kuat daripada 1 tulisan panjang sekali lalu berhenti.",
            resources: [
              { label: "GitHub", url: "https://github.com/", free: true },
              { label: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", free: true },
              { label: "dev.to (platform blog teknis gratis)", url: "https://dev.to/", free: true },
              { label: "Medium", url: "https://medium.com/", free: true }
            ] },
          { id: "f0-brand-2", title: "Set LinkedIn headline + lamar yang terbuka",
            detail: "Headline: 'Aspiring DevSecOps | CEH, CTIA | Web Dev + SysAdmin'. Lamar posisi entry yang pintunya terbuka duluan: BCA IT Engineer, SOC L1 di MSSP, DANA/fintech Risk & Cyber Patrol, IT Security entry-level, bahkan QA/Developer dengan minat security kuat. Jangan filter terlalu ketat di awal — tujuan fase ini adalah masuk ke funnel interview dan dapat feedback nyata dari pasar, bukan langsung dapat kerja.",
            resources: [
              { label: "BCA Karir", url: "https://karir.bca.co.id/", free: true },
              { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/", free: true },
              { label: "Glints (loker Indonesia)", url: "https://glints.com/id", free: true },
              { label: "JobStreet Indonesia", url: "https://www.jobstreet.co.id/", free: true }
            ] }
        ]
      }
    ],
    milestone: {
      summary: "Kamu siap lanjut ke Fase 1 kalau bisa MEMBUKTIKAN — bukan sekadar merasa paham — hal-hal berikut:",
      criteria: [
        "Bisa menjelaskan tiap tahap SDLC + minimal 1 kontrol security relevan tanpa membuka catatan (coba jelaskan ke orang lain atau rekam video 3 menit)",
        "Sudah membuat minimal 1 threat model STRIDE tertulis untuk fitur nyata (login/upload/transfer) dari project Laravel-mu",
        "Terbiasa kerja dengan feature branch → PR → review → merge, dibuktikan dari riwayat commit/PR di GitHub-mu sendiri",
        "GitHub profile & LinkedIn headline sudah live, dan sudah melamar ke minimal 3 posisi entry-level security/dev",
        "Sudah publish minimal 2 writeup/blog post teknis"
      ]
    }
  },
  {
    id: "fase-1", order: 1, code: "F1", name: "AppSec Praktis + Coding Security", months: "Bulan 2–7",
    goal: "Ubah CEH yang teoretis jadi kemampuan praktis yang bisa dibuktikan: TEMUKAN bug nyata, PERBAIKI dengan kode, dan JELASKAN dampaknya seperti pentester profesional.",
    pillars: ["AppSec"],
    topics: [
      {
        id: "f1-review", name: "Secure code review",
        why: "Ini keunggulan terbesarmu dibanding kandidat security lain — kamu bisa membaca dan menulis kode produksi, sementara mayoritas orang security (termasuk banyak pemegang CEH) hanya bisa klik-klik tool tanpa paham kenapa suatu baris kode rentan. Secure code review dipakai di mayoritas pekerjaan AppSec/DevSecOps harian, jauh lebih sering daripada exploit development.",
        tasks: [
          { id: "f1-review-1", title: "Latih temukan kelas bug utama di kode PHP/Node",
            detail: "SQLi, XSS, IDOR, SSRF, auth bypass, insecure deserialization, mass assignment, broken access control. Untuk tiap kelas: (1) temukan contohnya di kode PHP/Node/Laravel — lab atau project lama, (2) jelaskan akar masalahnya dalam 2-3 kalimat seperti menjelaskan ke reviewer PR, (3) perbaiki dengan kode nyata dan jelaskan kenapa fix itu cukup, bukan cuma menutup gejala. Kumpulkan semua di 1 repo referensi — modal langsung untuk case study remediation di Fase 4.",
            resources: [
              { label: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", free: true },
              { label: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", free: true },
              { label: "DVWA", url: "https://github.com/digininja/DVWA", free: true },
              { label: "OWASP Code Review Guide", url: "https://owasp.org/www-project-code-review-guide/", free: true },
              { label: "Laravel Security (docs resmi)", url: "https://laravel.com/docs/security", free: true }
            ] }
        ]
      },
      {
        id: "f1-tools", name: "Burp Suite + SAST/DAST dasar",
        why: "Ini alat kerja harian AppSec/DevSecOps — hampir semua JD di Indonesia menyebut minimal salah satu dari Burp/ZAP/Semgrep/SonarQube sebagai syarat. Mulai dari versi open-source dulu supaya kamu paham cara kerjanya, baru nanti gampang beradaptasi ke versi komersial (Checkmarx, Snyk) yang biasanya cuma beda UI & fitur enterprise.",
        tasks: [
          { id: "f1-tools-1", title: "Burp Suite mendalam",
            detail: "Kuasai Proxy (intercept request/response), Repeater (replay & modifikasi manual), Intruder (fuzzing otomatis), dan Scanner kalau pakai Pro/trial. Latih di lab PortSwigger sampai reflek: intercept login request, manipulasi parameter, replay dengan payload berbeda — tanpa harus buka tutorial di tiap langkah.",
            resources: [
              { label: "Burp Suite Community", url: "https://portswigger.net/burp/communitydownload", free: true },
              { label: "PortSwigger Burp Suite — Getting Started", url: "https://portswigger.net/burp/documentation/desktop/getting-started", free: true },
              { label: "PortSwigger Web Security Academy — All Labs", url: "https://portswigger.net/web-security/all-labs", free: true }
            ] },
          { id: "f1-tools-2", title: "Semgrep (SAST) + OWASP ZAP (DAST)",
            detail: "Semgrep berbasis pola kode (pattern matching) — cocok buatmu yang sudah bisa ngoding karena rule-nya gampang dibaca seperti kode biasa. Install, jalankan default ruleset ke project Laravel-mu, review tiap finding — banyak yang false positive, dan belajar membedakannya adalah skill tersendiri. ZAP untuk scan aplikasi yang sedang berjalan (dynamic). Kenali juga nama komersial yang sering disebut JD: Snyk, Checkmarx, Veracode, SonarQube — cukup tahu posisinya di pipeline, belum perlu mahir semua.",
            resources: [
              { label: "Semgrep", url: "https://semgrep.dev/", free: true },
              { label: "OWASP ZAP", url: "https://www.zaproxy.org/", free: true },
              { label: "SonarQube Community", url: "https://www.sonarsource.com/products/sonarqube/", free: true },
              { label: "Semgrep Registry (kumpulan rules siap pakai)", url: "https://semgrep.dev/explore", free: true },
              { label: "OWASP ZAP — Getting Started Guide", url: "https://www.zaproxy.org/getting-started/", free: true }
            ] },
          { id: "f1-tools-3", title: "Python untuk automation security",
            detail: "requests untuk HTTP automation, argparse untuk bikin CLI tool, dan parsing output scanner (JSON/XML) jadi laporan yang lebih ringkas. Latihan konkret: bikin script yang jalankan ZAP baseline scan lalu print ringkasan temuan HIGH/MEDIUM ke terminal. Ini bekal langsung untuk tooling di Fase 2 & 4.",
            resources: [
              { label: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com/", free: true },
              { label: "Real Python — requests library tutorial", url: "https://realpython.com/python-requests/", free: true },
              { label: "Python argparse (docs resmi)", url: "https://docs.python.org/3/library/argparse.html", free: true }
            ] }
        ]
      },
      {
        id: "f1-bounty", name: "Bug bounty (bukti lokasi-agnostik)",
        why: "Bug bounty bisa dikerjakan dari Lampung tanpa perlu pindah kota, dan reputasinya — laporan valid, reputation point — terbawa saat kamu melamar karena recruiter bisa verifikasi langsung. Fokus ke web app PHP/Laravel karena itu home advantage-mu dibanding pemburu bounty lain yang lebih kuat di mobile/binary.",
        tasks: [
          { id: "f1-bounty-1", title: "Target 2–3 laporan valid dalam 5 bulan",
            detail: "Daftar 1–2 platform, mulai dari program VDP (Vulnerability Disclosure Program, tanpa bounty) untuk latihan menulis laporan tanpa tekanan kompetisi cari duit. Target realistis: 2-3 laporan valid (accepted/triaged) dalam 5 bulan — kualitas laporan (reproducible steps, impact yang jelas) jauh lebih penting daripada kuantitas submit. Pelajari juga cara program menilai severity supaya ekspektasimu realistis.",
            resources: [
              { label: "HackerOne", url: "https://www.hackerone.com/", free: true },
              { label: "Bugcrowd", url: "https://www.bugcrowd.com/", free: true },
              { label: "Bugcrowd Vulnerability Rating Taxonomy", url: "https://www.bugcrowd.com/hackers/vulnerability-rating-taxonomy/", free: true },
              { label: "HackerOne Hacktivity (contoh laporan publik)", url: "https://hackerone.com/hacktivity", free: true }
            ] }
        ]
      },
      {
        id: "f1-cert", name: "Sertifikasi: eJPT",
        why: "eJPT relatif murah dibanding sertifikasi offensive lain, format ujiannya hands-on (bukan pilihan ganda teori), dan jadi bukti konkret bahwa kemampuan pentest-mu bukan cuma dari nonton video. Ini langkah sertifikasi praktis pertama yang direkomendasikan sebelum naik ke OSCP di Fase 5 yang jauh lebih berat.",
        tasks: [
          { id: "f1-cert-1", title: "Ambil eJPT (INE)",
            detail: "Ubah CEH yang teoretis jadi skill pentest praktis yang terbukti lewat ujian hands-on. INE sering menyediakan modul belajar gratis sebelum beli exam voucher — manfaatkan itu dulu untuk validasi kesiapan sebelum bayar.",
            resources: [
              { label: "eJPT (INE)", url: "https://security.ine.com/certifications/ejpt-certification/", free: false },
              { label: "INE Learning Platform (modul gratis tersedia)", url: "https://my.ine.com/", free: true }
            ] }
        ]
      }
    ],
    milestone: {
      summary: "Kamu siap lanjut ke Fase 2 kalau bisa membuktikan:",
      criteria: [
        "Bisa temukan & perbaiki instance nyata dari minimal 5 kelas OWASP Top 10 secara mandiri (tanpa panduan step-by-step), didokumentasikan di repo referensi",
        "Nyaman pakai Burp Suite (Proxy + Repeater + Intruder) untuk intercept & manipulasi request tanpa buka tutorial",
        "Sudah menjalankan Semgrep & ZAP di minimal 1 project nyata, dan bisa membedakan finding valid vs false positive",
        "Sudah submit minimal 1 laporan bug bounty/VDP — diterima atau ditolak, keduanya bukti proses yang valid",
        "Lulus eJPT"
      ]
    }
  },
  {
    id: "fase-2", order: 2, code: "F2", name: "CI/CD Security & Automation — Jantung DevSecOps", months: "Bulan 7–13",
    goal: "Kuasai yang membedakan DevSecOps dari AppSec biasa: mengotomasi security ke dalam pipeline supaya kontrol berjalan di setiap commit, bukan sesekali manual. Ini yang paling sering muncul eksplisit di JD DevSecOps Indonesia.",
    pillars: ["CI/CD Security", "Automation"],
    topics: [
      {
        id: "f2-cicd", name: "CI/CD platform + security gates",
        why: "Inti pekerjaan DevSecOps: security otomatis yang jalan di setiap commit/PR tanpa menunggu manusia klik tombol. Portofolio pipeline dengan security gate adalah artefak paling menjual di interview — jauh lebih meyakinkan daripada 'saya paham konsep DevSecOps' karena interviewer bisa langsung buka repo-nya dan lihat gate-nya benar-benar jalan.",
        tasks: [
          { id: "f2-cicd-1", title: "Kuasai 1 platform CI/CD mendalam",
            detail: "GitHub Actions atau GitLab CI (pilih 1 sampai benar-benar mahir), lalu kenali konsep dasar Jenkins yang masih banyak dipakai perusahaan lama. Pahami workflow/pipeline, jobs/stages, runners, dan cara kelola secrets dengan aman — jangan pernah hardcode credential di YAML. Coba bikin 1 pipeline sederhana dari nol tanpa contek template dulu, supaya paham struktur dasarnya.",
            resources: [
              { label: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", free: true },
              { label: "GitLab CI/CD Docs", url: "https://docs.gitlab.com/ee/ci/", free: true },
              { label: "GitHub Actions — Security hardening for GitHub Actions", url: "https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions", free: true },
              { label: "GitLab — Application security docs", url: "https://docs.gitlab.com/ee/user/application_security/", free: true }
            ] },
          { id: "f2-cicd-2", title: "Pasang security gates di pipeline",
            detail: "Integrasikan otomatis dan pastikan gate benar-benar MEMBLOKIR merge saat ada temuan kritis — bukan cuma tampil di log: SAST (Semgrep/SonarQube), SCA (Snyk/Dependabot/OWASP Dependency-Check), DAST (ZAP baseline scan), secret scanning (gitleaks/trufflehog). Uji failure case-nya: commit kode dengan bug sengaja, pastikan pipeline merah dan PR tidak bisa di-merge. Detail ini sering dilewatkan tapi paling penting dibuktikan ke interviewer.",
            resources: [
              { label: "Snyk", url: "https://snyk.io/", free: true },
              { label: "OWASP Dependency-Check", url: "https://owasp.org/www-project-dependency-check/", free: true },
              { label: "gitleaks", url: "https://github.com/gitleaks/gitleaks", free: true },
              { label: "trufflehog", url: "https://github.com/trufflesecurity/trufflehog", free: true },
              { label: "Dependabot (GitHub, gratis untuk repo publik)", url: "https://docs.github.com/en/code-security/dependabot", free: true },
              { label: "GitHub Advanced Security — overview", url: "https://docs.github.com/en/code-security", free: true }
            ] }
        ]
      },
      {
        id: "f2-container", name: "Container security",
        why: "Hampir semua aplikasi modern dikirim sebagai container image — kalau kamu tidak bisa hardening & scan image, portofolio pipeline-mu belum lengkap di mata recruiter yang perusahaannya sudah full containerized, mayoritas fintech/bank digital Indonesia 2026.",
        tasks: [
          { id: "f2-container-1", title: "Docker hardening + image scanning",
            detail: "Trivy/Grype untuk scan image (OS package & app dependency vulnerabilities), plus best practice Dockerfile: base image minimal (alpine/distroless), multi-stage build, non-root user, jangan simpan secret di layer image. Praktikkan: scan 1 image publik yang kamu tahu punya banyak CVE (misal base image lama), lalu perbaiki Dockerfile sampai temuan HIGH/CRITICAL berkurang signifikan.",
            resources: [
              { label: "Trivy", url: "https://github.com/aquasecurity/trivy", free: true },
              { label: "Docker security (docs)", url: "https://docs.docker.com/engine/security/", free: true },
              { label: "Grype (Anchore)", url: "https://github.com/anchore/grype", free: true },
              { label: "Docker Official — Best practices for writing Dockerfiles", url: "https://docs.docker.com/develop/develop-images/dockerfile_best-practices/", free: true }
            ] },
          { id: "f2-container-2", title: "Dasar Kubernetes security",
            detail: "Pod Security Standards (pengganti PodSecurityPolicy yang deprecated), RBAC (siapa boleh akses apa), Network Policy (kontrol traffic antar pod). Cukup paham konsep & bisa baca manifest YAML-nya dulu; diperdalam ke runtime security & CIS Benchmark di Fase 5 kalau target perusahaan pakai K8s berat.",
            resources: [
              { label: "Kubernetes Security (docs)", url: "https://kubernetes.io/docs/concepts/security/", free: true },
              { label: "kube-bench (CIS)", url: "https://github.com/aquasecurity/kube-bench", free: true },
              { label: "Kubernetes — Pod Security Standards", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/", free: true }
            ] }
        ]
      },
      {
        id: "f2-go", name: "Golang untuk security tooling",
        why: "Bukan untuk jadi backend developer Go — tapi supaya kamu bisa membaca dan memodifikasi source code tools DevSecOps populer, karena Trivy, gitleaks, nuclei, dan kube-bench semuanya ditulis Go. Kemampuan ini jadi pembeda kuat: banyak kandidat DevSecOps bisa PAKAI tools, sedikit yang bisa BIKIN atau MEMODIFIKASI-nya.",
        tasks: [
          { id: "f2-go-1", title: "Go fundamentals + bikin 1 tool kecil",
            detail: "Kuasai sintaks dasar, struct, error handling, goroutine dasar (concurrency), dan net/http untuk request/response sederhana. Bangun 1 tool automation nyata: wrapper yang jalankan beberapa scanner sekaligus (misal Trivy + gitleaks) dan gabungkan outputnya, atau auto-report yang parse hasil scan jadi ringkasan markdown. Simpan sebagai repo terpisah dengan README — cikal bakal proyek automation di Fase 4.",
            resources: [
              { label: "A Tour of Go", url: "https://go.dev/tour/", free: true },
              { label: "Go by Example", url: "https://gobyexample.com/", free: true },
              { label: "Effective Go (dokumentasi resmi)", url: "https://go.dev/doc/effective_go", free: true }
            ] }
        ]
      },
      {
        id: "f2-portfolio", name: "Portofolio: pipeline ber-security-gate",
        why: "Artefak paling kuat yang bisa kamu tunjukkan di interview — recruiter DevSecOps ingin lihat kamu benar-benar bisa membangun ini dari nol, bukan cuma paham teorinya. Repo ini juga jadi fondasi untuk Proyek 1 di Fase 4, versi reusable/template-nya.",
        tasks: [
          { id: "f2-portfolio-1", title: "Bangun 1 pipeline CI/CD lengkap di GitHub",
            detail: "Terapkan ke proyek Laravel-mu: commit → SAST → SCA → secret scan → build image → Trivy scan → DAST → deploy, boleh ke environment staging sederhana. Dokumentasikan tiap gate & temuannya di README: apa yang di-scan, kenapa dipilih tool itu, contoh temuan nyata yang sudah diperbaiki, dan screenshot pipeline yang jalan hijau. Ini yang paling sering dibuka interviewer saat screen-share.",
            resources: [
              { label: "OWASP DSOMM (acuan kematangan)", url: "https://owasp.org/www-project-devsecops-maturity-model/", free: true },
              { label: "GitHub Actions Marketplace (cari action siap pakai)", url: "https://github.com/marketplace?type=actions", free: true }
            ] }
        ]
      },
      {
        id: "f2-cert", name: "Sertifikasi: CompTIA Security+",
        why: "Pemenuh syarat formal yang sering diminta eksplisit di lowongan bank/fintech Indonesia — banyak JD mencantumkan 'Security+ atau setara' sebagai syarat administratif, meski secara skill levelnya lebih dasar dibanding eJPT yang sudah kamu ambil di Fase 1.",
        tasks: [
          { id: "f2-cert-1", title: "Ambil CompTIA Security+",
            detail: "Validasi dasar security yang diakui luas industri Indonesia — cakupannya luas (network, compliance, risk management, cryptography dasar) jadi bagus untuk menutup celah pengetahuan teori yang mungkin terlewat dari jalur praktis eJPT.",
            resources: [
              { label: "CompTIA Security+", url: "https://www.comptia.org/certifications/security", free: false },
              { label: "Professor Messer (materi gratis)", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/", free: true },
              { label: "CompTIA CertMaster Practice (latihan soal resmi)", url: "https://www.comptia.org/certifications/certmaster-practice", free: false }
            ] }
        ]
      }
    ],
    milestone: {
      summary: "Kamu siap lanjut ke Fase 3 kalau bisa membuktikan:",
      criteria: [
        "Sudah membangun 1 pipeline CI/CD end-to-end dengan minimal 4 security gate (SAST, SCA, container scan, secret scan) yang terbukti memblokir merge saat ada temuan kritis — bukan cuma tampil di log",
        "Bisa hardening Dockerfile & scan image dengan Trivy/Grype secara mandiri, dan bisa jelaskan kenapa tiap temuan penting",
        "Sudah membangun & publish 1 tool automation kecil di Go dengan README",
        "Repo portofolio pipeline sudah didokumentasikan lengkap dan siap ditunjukkan saat screen-share interview",
        "Lulus CompTIA Security+"
      ]
    }
  },
  {
    id: "fase-3", order: 3, code: "F3", name: "Cloud Security & IaC", months: "Bulan 13–20",
    goal: "Hampir semua role DevSecOps di Indonesia menyentuh cloud — Kredivo eksplisit minta AWS+GCP, IAM, Terraform. Ini fase yang mengangkatmu dari 'AppSec engineer' ke 'DevSecOps engineer' yang dibayar dua digit juta.",
    pillars: ["Cloud Security", "IaC"],
    topics: [
      {
        id: "f3-cloud", name: "Cloud fundamentals + security",
        why: "AWS paling dominan dipakai perusahaan Indonesia, termasuk fintech & bank digital, jadi prioritaskan itu dulu sebelum melirik GCP/Azure. Kuasai model keamanan cloud — shared responsibility model — sebelum masuk ke otomasinya, karena banyak breach cloud terjadi bukan karena AWS-nya bobol, melainkan karena misconfiguration dari sisi pengguna.",
        tasks: [
          { id: "f3-cloud-1", title: "AWS security dasar",
            detail: "IAM (least privilege — user/role cuma dapat izin yang benar-benar perlu), VPC & security groups (kontrol network), KMS (enkripsi & manajemen key), S3 hardening (bucket policy, block public access — penyebab breach paling umum), CloudTrail (logging semua API call untuk audit). Praktikkan langsung di AWS Free Tier: bikin 1 VPC kecil, 1 S3 bucket dengan policy ketat, 1 IAM role dengan permission minimal.",
            resources: [
              { label: "AWS Skill Builder", url: "https://skillbuilder.aws/", free: true },
              { label: "AWS Well-Architected — Security Pillar", url: "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html", free: true },
              { label: "AWS IAM Best Practices (docs resmi)", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html", free: true },
              { label: "AWS Free Tier", url: "https://aws.amazon.com/free/", free: true }
            ] },
          { id: "f3-cloud-2", title: "CSPM — deteksi misconfig cloud",
            detail: "Prowler/ScoutSuite (open-source) untuk audit postur keamanan cloud secara otomatis — jalankan ke sandbox AWS account milikmu sendiri, review hasilnya, dan bikin remediation plan untuk minimal 5 temuan diurutkan berdasar severity. Ini skill CSPM (Cloud Security Posture Management) yang makin sering disebut di JD DevSecOps senior.",
            resources: [
              { label: "Prowler", url: "https://github.com/prowler-cloud/prowler", free: true },
              { label: "ScoutSuite", url: "https://github.com/nccgroup/ScoutSuite", free: true }
            ] }
        ]
      },
      {
        id: "f3-iac", name: "IaC & Policy as Code",
        why: "Inti DevSecOps modern: infrastruktur ditulis sebagai kode yang di-scan sebelum di-apply, bukan dikonfigurasi manual lewat console lalu diaudit belakangan. Ini persis requirement yang disebut eksplisit di JD Kredivo dan fintech sejenis.",
        tasks: [
          { id: "f3-iac-1", title: "Terraform + IaC security scanning",
            detail: "Tulis infra kecil via Terraform — misal VPC + EC2 + S3 — scan dengan Checkov/tfsec SEBELUM apply, perbaiki temuannya satu per satu sampai bersih dari HIGH/CRITICAL. Dokumentasikan sebagai 'secure IaC pipeline': commit → tfsec/Checkov scan → (kalau lolos) terraform plan → apply. Ini fondasi langsung untuk Proyek 4 di Fase 4.",
            resources: [
              { label: "Terraform (HashiCorp)", url: "https://developer.hashicorp.com/terraform/tutorials", free: true },
              { label: "Checkov", url: "https://www.checkov.io/", free: true },
              { label: "tfsec", url: "https://github.com/aquasecurity/tfsec", free: true },
              { label: "HashiCorp Terraform — Security best practices", url: "https://developer.hashicorp.com/terraform/tutorials/security", free: true }
            ] },
          { id: "f3-iac-2", title: "Policy as Code (OPA/Rego) + secrets management",
            detail: "Dasar OPA/Rego untuk enforce kebijakan sebagai kode — misal 'semua S3 bucket wajib private', 'semua resource wajib punya tag owner' — coba tulis 1 policy custom dan uji terhadap Terraform plan-mu. HashiCorp Vault atau AWS Secrets Manager untuk kelola rahasia (API key, DB password) supaya tidak pernah hardcode di kode atau IaC.",
            resources: [
              { label: "Open Policy Agent", url: "https://www.openpolicyagent.org/docs/latest/", free: true },
              { label: "HashiCorp Vault", url: "https://developer.hashicorp.com/vault/tutorials", free: true },
              { label: "OPA — Rego Playground (latihan interaktif)", url: "https://play.openpolicyagent.org/", free: true }
            ] }
        ]
      },
      {
        id: "f3-cert", name: "Sertifikasi cloud",
        why: "Cloud jadi standar hampir semua role DevSecOps modern. Mulai dari sertifikasi dasar yang murah dan cepat untuk validasi fondasi, baru naik ke security specialty yang levelnya jauh lebih dalam dan lebih dihargai recruiter senior.",
        tasks: [
          { id: "f3-cert-1", title: "AWS Cloud Practitioner → Security Specialty",
            detail: "Ambil AWS Cloud Practitioner dulu — dasar, cepat, relatif murah — untuk validasi fondasi cloud secara umum, baru lanjut ke AWS Security Specialty yang jauh lebih dalam dan spesifik ke security. Kalau perusahaan targetmu lebih banyak pakai Azure/Microsoft stack, ambil AZ-500 (Security Engineer) atau SC-200 (Security Operations Analyst) sebagai alternatif.",
            resources: [
              { label: "AWS Cloud Practitioner", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/", free: false },
              { label: "AWS Security Specialty", url: "https://aws.amazon.com/certification/certified-security-specialty/", free: false },
              { label: "Microsoft AZ-500 (Azure Security Engineer)", url: "https://learn.microsoft.com/en-us/certifications/exams/az-500/", free: false }
            ] }
        ]
      }
    ],
    milestone: {
      summary: "Kamu siap lanjut ke Fase 4 kalau bisa membuktikan:",
      criteria: [
        "Bisa deploy infra kecil di AWS lewat Terraform yang lolos scan Checkov/tfsec tanpa temuan HIGH/CRITICAL",
        "Sudah jalankan CSPM scan (Prowler/ScoutSuite) di sandbox account dan menulis remediation plan untuk minimal 5 temuan",
        "Bisa tulis 1 policy OPA/Rego custom dan menjelaskan cara kerjanya",
        "Paham & bisa demonstrasikan shared responsibility model + least privilege IAM tanpa perlu buka dokumentasi",
        "Minimal lulus AWS Cloud Practitioner (Security Specialty jadi nilai tambah kuat)"
      ]
    }
  },
  {
    id: "fase-4", order: 4, code: "F4", name: "Portofolio Proyek Industri", months: "Bulan 13–20 (paralel F3)",
    goal: "Ubah skill dari F1–F3 jadi 4 proyek nyata yang bisa ditunjukkan ke recruiter — bukan lagi 'saya belajar X', tapi 'ini yang saya bangun'.",
    pillars: ["Portfolio", "Showcase"],
    topics: [
      {
        id: "f4-pipeline", name: "Proyek 1 — Reusable secure CI/CD pipeline",
        why: "Recruiter DevSecOps paling sering minta bukti pipeline karena itu output paling terukur dari kerja sehari-hari. Versi reusable — bukan sekali pakai per proyek — menunjukkan kamu berpikir sebagai platform engineer yang membangun sesuatu untuk dipakai tim lain, level di atas sekadar 'bisa bikin 1 pipeline buat 1 proyek'.",
        tasks: [
          { id: "f4-pipeline-1", title: "Bangun GitHub Actions reusable workflow / template repo",
            detail: "Ambil pipeline dari F2 (f2-portfolio-1), rapikan jadi reusable workflow (workflow_call di GitHub Actions) atau template repository dengan input yang bisa dikustomisasi: SAST → SCA → secret scan → build → image scan → DAST. Publikasikan sebagai repo terpisah dengan README yang menjelaskan cara pakai untuk proyek lain — bukan cuma proyekmu sendiri — lengkap dengan contoh file workflow yang tinggal copy-paste.",
            resources: [
              { label: "Reusing workflows (GitHub Docs)", url: "https://docs.github.com/en/actions/using-workflows/reusing-workflows", free: true },
              { label: "GitHub template repository", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository", free: true },
              { label: "GitHub Actions — Creating a composite action", url: "https://docs.github.com/en/actions/creating-actions/creating-a-composite-action", free: true }
            ] }
        ]
      },
      {
        id: "f4-remediation", name: "Proyek 2 — Vulnerable app remediation case study",
        why: "Bukti langsung skill secure code review-mu — keunggulan terbesarmu dari background PHP/Laravel. Recruiter, apalagi yang non-teknis seperti HR/hiring manager yang ikut screening awal, suka before/after yang konkret dan bisa dibaca dalam 5 menit tanpa perlu paham detail teknis mendalam.",
        tasks: [
          { id: "f4-remediation-1", title: "Audit + perbaiki 8–10 kerentanan di app rentan",
            detail: "Pakai OWASP Juice Shop, DVWA, atau proyek Laravel lamamu sendiri — yang terakhir lebih otentik. Untuk tiap bug: root cause (kenapa bisa terjadi), PoC (bukti eksploitasi, boleh screenshot/curl command), fix (kode nyata sebelum-sesudah), dan skor CVSS — latih menghitung sendiri, jangan cuma comot dari tools. Kumpulkan jadi 1 repo fork dengan commit history rapi; idealnya 1 commit = 1 fix, supaya reviewer bisa lihat progresmu lewat git log.",
            resources: [
              { label: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", free: true },
              { label: "CVSS Calculator", url: "https://www.first.org/cvss/calculator/3.1", free: true }
            ] },
          { id: "f4-remediation-2", title: "Tulis case study",
            detail: "1 artikel blog — lanjutan dari F0-brand: ringkas 3–4 bug paling menarik, jelaskan dampak BISNIS-nya, misal 'bug ini bisa bikin penyerang lihat saldo user lain' bukan cuma 'ini IDOR di endpoint /api/balance' — karena ini yang dibaca hiring manager non-teknis yang ikut screening awal CV-mu.",
            resources: [
              { label: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", free: true },
              { label: "Contoh writeup vulnerability disclosure (HackerOne Hacktivity)", url: "https://hackerone.com/hacktivity", free: true }
            ] }
        ]
      },
      {
        id: "f4-automation", name: "Proyek 3 — Security automation tool",
        why: "Bukti kamu bisa BIKIN tools, bukan cuma pakai tools — ini yang membedakan DevSecOps engineer dari security analyst yang cuma klik-klik dashboard vendor. Tool aggregator semacam ini juga jadi kebutuhan nyata di tim kecil yang belum mampu beli platform enterprise.",
        tasks: [
          { id: "f4-automation-1", title: "Bangun unified scanner aggregator (Go atau Python)",
            detail: "Jalankan Semgrep + Trivy + gitleaks, normalisasi output ketiganya ke format SARIF — standar yang dipahami GitHub Code Scanning — gabung jadi 1 laporan konsolidasi, lalu post otomatis sebagai komentar PR atau kirim ke Slack webhook. Kembangkan dari tool kecil di F2-go jadi versi yang lebih matang: ada CLI flags untuk pilih scanner mana yang jalan, error handling yang jelas, dan README dengan contoh output.",
            resources: [
              { label: "SARIF (docs)", url: "https://docs.github.com/en/code-security/code-scanning/integrating-with-code-scanning/sarif-support-for-code-scanning", free: true },
              { label: "Go by Example", url: "https://gobyexample.com/", free: true },
              { label: "DefectDojo (referensi platform agregasi vuln open-source)", url: "https://github.com/DefectDojo/django-DefectDojo", free: true }
            ] }
        ]
      },
      {
        id: "f4-cloudkit", name: "Proyek 4 — Secure cloud & IaC starter kit",
        why: "Persis yang diminta Kredivo & fintech lain: modul Terraform yang aman by default — bukan aman kalau dikonfigurasi dengan benar oleh orang lain — plus policy-as-code yang menolak PR berbahaya sebelum apply ke infra nyata, sehingga mencegah kesalahan alih-alih cuma mendeteksinya belakangan.",
        tasks: [
          { id: "f4-cloudkit-1", title: "Terraform module hardened (VPC/IAM/S3) + policy gate",
            detail: "Tulis 2–3 modul Terraform reusable — misal VPC hardened, S3 private-by-default, IAM role dengan boundary — dengan best practice built-in, plus pipeline CI yang menjalankan Checkov/tfsec dan MEMBLOKIR merge kalau ada temuan HIGH/CRITICAL, uji failure case-nya seperti di F2. Tambahkan 1 laporan Prowler/ScoutSuite dari sandbox AWS account-mu sebagai bukti CSPM, lengkap dengan remediation plan untuk temuan yang ditemukan.",
            resources: [
              { label: "Checkov", url: "https://www.checkov.io/", free: true },
              { label: "Terraform Registry (referensi modul)", url: "https://registry.terraform.io/", free: true }
            ] }
        ]
      },
      {
        id: "f4-showcase", name: "Kemas & pamerkan",
        why: "Proyek bagus tanpa presentasi bagus tidak akan dilihat recruiter yang scan profil GitHub dalam 30 detik pertama. Bagaimana kamu mengemas 4 proyek ini sama pentingnya dengan kualitas proyeknya sendiri.",
        tasks: [
          { id: "f4-showcase-1", title: "Pin 4 repo + tulis README recruiter-friendly",
            detail: "Tiap repo wajib punya: 1 paragraf pembuka 'masalah yang diselesaikan' — bukan cuma daftar fitur teknis, diagram atau screenshot yang menunjukkan hasil kerja tool/pipeline-nya, dan langkah cara jalanin yang jelas sampai siapa pun bisa clone & run dalam kurang dari 5 menit. Pin ke 4 slot GitHub profile, urutkan dari yang paling relevan ke role target, cross-link dari LinkedIn featured section dan blog post (F0-brand) supaya semua saling memperkuat satu sama lain.",
            resources: [
              { label: "GitHub profile README", url: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme", free: true },
              { label: "Awesome README (kumpulan contoh README bagus)", url: "https://github.com/matiassingers/awesome-readme", free: true }
            ] }
        ]
      }
    ],
    milestone: {
      summary: "Kamu siap lanjut ke Fase 5 — atau mulai lamar serius ke role DevSecOps mid-level — kalau bisa membuktikan:",
      criteria: [
        "4 repo portofolio live & public, masing-masing dengan README lengkap (problem, cara kerja, demo/screenshot)",
        "Repo pipeline reusable sudah pernah dipakai ulang minimal di 1 proyek lain — bukan cuma di proyek aslinya",
        "Minimal 1 case study remediation sudah dipublikasikan sebagai blog post",
        "4 repo tersebut sudah di-pin di GitHub profile dan di-link dari LinkedIn",
        "Bisa jelaskan tiap proyek dalam 2 menit seperti menjawab pertanyaan interview 'ceritakan salah satu proyekmu'"
      ]
    }
  },
  {
    id: "fase-5", order: 5, code: "F5", name: "Konsolidasi & Level-up", months: "Bulan 20+",
    goal: "Perdalam runtime & Kubernetes security, kembangkan pengaruh ke tim — bukan cuma ke tools — dan siapkan sertifikasi level senior untuk posisi mid-senior DevSecOps/AppSec.",
    pillars: ["Runtime Security", "Leadership"],
    topics: [
      {
        id: "f5-k8s", name: "Kubernetes security lanjutan",
        why: "Kalau perusahaan targetmu pakai Kubernetes secara berat — dan banyak fintech skala besar sudah begitu — penguasaan security di layer ini membuatmu menonjol dibanding kandidat lain yang cuma paham container security dasar dari Fase 2.",
        tasks: [
          { id: "f5-k8s-1", title: "CIS Benchmark + runtime security (Falco)",
            detail: "Admission controllers (menolak deployment yang tidak memenuhi kebijakan, misal image tanpa scan), Falco untuk deteksi runtime (anomali behavior di dalam container yang sedang jalan), dan hardening cluster secara umum mengikuti CIS Benchmark. Praktikkan di cluster lokal (minikube/kind) — jalankan kube-bench, review temuannya, perbaiki konfigurasi satu per satu.",
            resources: [
              { label: "Falco", url: "https://falco.org/docs/", free: true },
              { label: "Kubernetes CIS Benchmark", url: "https://www.cisecurity.org/benchmark/kubernetes", free: true },
              { label: "kube-bench (CIS Kubernetes Benchmark scanner)", url: "https://github.com/aquasecurity/kube-bench", free: true }
            ] }
        ]
      },
      {
        id: "f5-champion", name: "Security champion mindset",
        why: "DevSecOps senior dinilai dari dampaknya ke tim — berapa banyak developer lain yang jadi lebih aware security karena kamu — bukan cuma dari seberapa banyak tools yang kamu kuasai. Ini transisi dari individual contributor ke 'security champion' yang dipercaya organisasi.",
        tasks: [
          { id: "f5-champion-1", title: "Bangun materi & budaya secure coding",
            detail: "Buat panduan/checklist secure coding untuk tim — boleh berbasis apa yang kamu pelajari di Fase 1 — presentasikan temuan dari proyekmu di meetup internal atau bahkan publik di komunitas, dan jadi rujukan pertama soal security di tim dev tempatmu kerja. Ini skill soft yang sering jadi pembeda promosi ke level senior.",
            resources: [ { label: "OWASP SAMM", url: "https://owaspsamm.org/", free: true } ] }
        ]
      },
      {
        id: "f5-cert", name: "Sertifikasi senior (opsional)",
        why: "Target jangka panjang untuk memperkuat profil di level mid-senior — tidak wajib segera, tapi baik direncanakan sebagai arah karier 1-2 tahun ke depan.",
        tasks: [
          { id: "f5-cert-1", title: "OSCP atau CISSP (jangka panjang)",
            detail: "OSCP = bukti offensive security yang sangat dihormati industri, dengan format ujian 24 jam hands-on yang levelnya jauh di atas eJPT. CISSP butuh minimal 5 tahun pengalaman kerja relevan untuk sertifikasi penuh — jadi ini target jauh setelah beberapa tahun bekerja, bukan untuk fresh graduate atau entry level.",
            resources: [
              { label: "OSCP (OffSec)", url: "https://www.offsec.com/courses/pen-200/", free: false },
              { label: "CISSP (ISC2)", url: "https://www.isc2.org/certifications/cissp", free: false },
              { label: "TryHackMe (latihan hands-on pendukung OSCP)", url: "https://tryhackme.com/", free: false }
            ] }
        ]
      }
    ],
    milestone: {
      summary: "Fase ini adalah puncak konsolidasi karier — tandanya kamu sudah di level senior kalau:",
      criteria: [
        "Bisa hardening cluster Kubernetes & jalankan kube-bench + Falco secara mandiri",
        "Sudah pernah mempresentasikan temuan/security training ke tim atau komunitas, internal maupun publik",
        "Punya minimal 1 checklist/panduan secure coding yang benar-benar dipakai tim",
        "Progress OSCP atau sertifikasi senior lain sudah dimulai — opsional, tapi direncanakan"
      ]
    }
  }
];

export const ALL_TASK_IDS: string[] = PHASES.flatMap((p) =>
  p.topics.flatMap((t) => t.tasks.map((task) => task.id))
);

export const TOOL_STACK = [
  { cat: "SAST", tools: "Semgrep, SonarQube, Checkmarx" },
  { cat: "DAST", tools: "OWASP ZAP, Burp Suite" },
  { cat: "SCA", tools: "Snyk, Dependabot, OWASP Dependency-Check" },
  { cat: "Secret scan", tools: "gitleaks, trufflehog" },
  { cat: "Container", tools: "Trivy, Grype, Docker, Kubernetes" },
  { cat: "IaC security", tools: "Checkov, tfsec, Terraform" },
  { cat: "CSPM", tools: "Prowler, ScoutSuite" },
  { cat: "CI/CD", tools: "GitHub Actions, GitLab CI, Jenkins" },
  { cat: "Policy/Secrets", tools: "OPA/Rego, HashiCorp Vault" },
  { cat: "Bahasa", tools: "Python & Go (tooling & automation)" }
];
