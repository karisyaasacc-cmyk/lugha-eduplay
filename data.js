// GANTI link berikut dengan milikmu
const LINK={pemula:"https://forms.gle/GANTI-PEMULA",menengah:"https://forms.gle/GANTI-MENENGAH",worksheet:"https://lynk.id/GANTI-USERNAME"};
// Rekaman penutur asli: "teks Arab":"audio/nama.mp3". Yang kosong memakai suara mesin.
const AUDIO={};
const rows=s=>s.split(";").map(r=>r.split("|"));
// [huruf, nama, latin]
const HIJAIYAH=rows("ا|أَلِف|alif;ب|بَاء|ba;ت|تَاء|ta;ث|ثَاء|tsa;ج|جِيم|jim;ح|حَاء|ha;خ|خَاء|kha;د|دَال|dal;ذ|ذَال|dzal;ر|رَاء|ra;ز|زَاي|zai;س|سِين|sin;ش|شِين|syin;ص|صَاد|shad;ض|ضَاد|dhad;ط|طَاء|tha;ظ|ظَاء|zha;ع|عَيْن|'ain;غ|غَيْن|ghain;ف|فَاء|fa;ق|قَاف|qaf;ك|كَاف|kaf;ل|لَام|lam;م|مِيم|mim;ن|نُون|nun;ه|هَاء|Ha;و|وَاو|wau;ي|يَاء|ya");
const HARAKAT=rows("بَ|Fathah: ba;بِ|Kasrah: bi;بُ|Dhammah: bu;بً|Fathatain: ban;بٍ|Kasratain: bin;بٌ|Dhammatain: bun;أَبْ|Sukun: ab;رَبَّ|Tasydid: rabba;بَا|Mad alif: baa;بِي|Mad ya: bii;بُو|Mad wau: buu");
// [gambar, arab, latin, arti]
const MUFRADAT={
Angka:"1️⃣|وَاحِدٌ|waahidun|satu;2️⃣|اِثْنَانِ|itsnaani|dua;3️⃣|ثَلَاثَةٌ|tsalaatsatun|tiga;4️⃣|أَرْبَعَةٌ|arba'atun|empat;5️⃣|خَمْسَةٌ|khamsatun|lima;6️⃣|سِتَّةٌ|sittatun|enam;7️⃣|سَبْعَةٌ|sab'atun|tujuh;8️⃣|ثَمَانِيَةٌ|tsamaaniyatun|delapan;9️⃣|تِسْعَةٌ|tis'atun|sembilan;🔟|عَشَرَةٌ|'asyaratun|sepuluh",
Sekolah:"📘|كِتَابٌ|kitaabun|buku;✏️|قَلَمٌ|qalamun|pena;🎒|حَقِيبَةٌ|haqiibatun|tas;🪑|كُرْسِيٌّ|kursiyyun|kursi;📏|مِسْطَرَةٌ|mistharatun|penggaris;🏫|فَصْلٌ|fashlun|kelas",
Keluarga:"👨|أَبٌ|abun|ayah;👩|أُمٌّ|ummun|ibu;👦|أَخٌ|akhun|saudara laki-laki;👧|أُخْتٌ|ukhtun|saudara perempuan;👴|جَدٌّ|jaddun|kakek;👵|جَدَّةٌ|jaddatun|nenek",
"Anggota Tubuh":"👁️|عَيْنٌ|'ainun|mata;👂|أُذُنٌ|udzunun|telinga;👃|أَنْفٌ|anfun|hidung;👄|فَمٌ|famun|mulut;✋|يَدٌ|yadun|tangan;🦶|رِجْلٌ|rijlun|kaki",
"Buah-buahan":"🍎|تُفَّاحٌ|tuffaahun|apel;🍌|مَوْزٌ|mauzun|pisang;🍊|بُرْتُقَالٌ|burtuqaalun|jeruk;🍇|عِنَبٌ|'inabun|anggur;🥭|مَانْجُو|maanjuu|mangga;🍉|بِطِّيخٌ|bith-thiikhun|semangka",
Sayuran:"🥕|جَزَرٌ|jazarun|wortel;🍅|طَمَاطِمُ|thamaathimu|tomat;🥔|بَطَاطِسُ|bathaathisu|kentang;🥒|خِيَارٌ|khiyaarun|mentimun;🧅|بَصَلٌ|bashalun|bawang;🥬|خَسٌّ|khassun|selada",
"Tempat Umum":"🕌|مَسْجِدٌ|masjidun|masjid;🏫|مَدْرَسَةٌ|madrasatun|sekolah;🏥|مُسْتَشْفَى|mustasyfaa|rumah sakit;🛒|سُوقٌ|suuqun|pasar;📚|مَكْتَبَةٌ|maktabatun|perpustakaan;🌳|حَدِيقَةٌ|hadiiqatun|taman"};
// [gambar, arti, madhi, mudhari', amr]
const FIIL=rows("✍️|menulis|كَتَبَ|يَكْتُبُ|اُكْتُبْ;📖|membaca|قَرَأَ|يَقْرَأُ|اِقْرَأْ;🍽️|makan|أَكَلَ|يَأْكُلُ|كُلْ;🥛|minum|شَرِبَ|يَشْرَبُ|اِشْرَبْ;🪑|duduk|جَلَسَ|يَجْلِسُ|اِجْلِسْ;🚶|pergi|ذَهَبَ|يَذْهَبُ|اِذْهَبْ");
const INFO={
Madhi:["الْفِعْلُ الْمَاضِي: مَا دَلَّ عَلَى حَدَثٍ وَقَعَ فِي الزَّمَنِ الْمَاضِي","Kata kerja untuk perbuatan yang sudah terjadi."],
"Mudhari'":["الْفِعْلُ الْمُضَارِعُ: مَا دَلَّ عَلَى حَدَثٍ يَقَعُ فِي الْحَالِ أَوِ الْمُسْتَقْبَلِ","Kata kerja untuk perbuatan yang sedang atau akan terjadi."],
Amr:["فِعْلُ الْأَمْرِ: مَا يُطْلَبُ بِهِ حُصُولُ شَيْءٍ بَعْدَ زَمَنِ التَّكَلُّمِ","Kata kerja perintah."]};
const DHAMIR=rows("هُوَ|huwa|dia (1 laki-laki);هُمَا|humaa|mereka berdua (laki-laki);هُمْ|hum|mereka (laki-laki);هِيَ|hiya|dia (1 perempuan);هُمَا|humaa|mereka berdua (perempuan);هُنَّ|hunna|mereka (perempuan);أَنْتَ|anta|kamu (laki-laki);أَنْتُمَا|antumaa|kalian berdua (laki-laki);أَنْتُمْ|antum|kalian (laki-laki);أَنْتِ|anti|kamu (perempuan);أَنْتُمَا|antumaa|kalian berdua (perempuan);أَنْتُنَّ|antunna|kalian (perempuan);أَنَا|ana|saya;نَحْنُ|nahnu|kami/kita");
// [gambar, mufrad, mutsanna, jamak]
const JUMLAH=rows("✏️|قَلَمٌ|قَلَمَانِ|أَقْلَامٌ;📘|كِتَابٌ|كِتَابَانِ|كُتُبٌ;👨‍🏫|مُعَلِّمٌ|مُعَلِّمَانِ|مُعَلِّمُونَ;👩‍🏫|مُعَلِّمَةٌ|مُعَلِّمَتَانِ|مُعَلِّمَاتٌ");
