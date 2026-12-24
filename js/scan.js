document.addEventListener('DOMContentLoaded', () => {
    // Link Model Teachable Machine (Silakan ganti jika ada URL model terbaru)
    const MODEL_URL = "https://teachablemachine.withgoogle.com/models/dcd7sh-vM/";

    // Data Perawatan berdasarkan Jenis Kain
    const FABRIC_DATABASE = {
        "COTTON": {
            displayName: "COTTON",
            mencuci: [
                "Gunakan air dingin atau suhu rendah",
                "Gunakan deterjen lembut",
                "Jangan mengucek terlalu keras",
                "Jangan gunakan pemutih berlebihan"
            ],
            mengeringkan: [
                "Jemur di tempat teduh",
                "Hindari paparan matahari langsung terlalu lama",
                "Jangan menggunakan suhu panas berlebihan"
            ],
            menyetrika: [
                "Gunakan suhu sedang",
                "Setrika dari bagian dalam jika memungkinkan"
            ]
        },
        "POLYESTER": {
            displayName: "POLYESTER",
            mencuci: [
                "Gunakan air dingin atau hangat",
                "Gunakan deterjen secukupnya",
                "Hindari suhu air yang terlalu panas",
                "Jangan menggosok terlalu keras"
            ],
            mengeringkan: [
                "Jemur di tempat yang memiliki sirkulasi udara baik",
                "Hindari panas berlebihan",
                "Jangan gunakan pengering dengan suhu terlalu tinggi"
            ],
            menyetrika: [
                "Gunakan suhu rendah hingga sedang",
                "Hindari suhu setrika terlalu tinggi"
            ]
        },
        "WOOL": {
            displayName: "WOOL",
            mencuci: [
                "Sebaiknya cuci menggunakan tangan",
                "Gunakan air dingin",
                "Gunakan deterjen khusus bahan lembut",
                "Jangan mengucek atau memeras terlalu kuat"
            ],
            mengeringkan: [
                "Keringkan dengan posisi mendatar",
                "Hindari paparan matahari langsung",
                "Jangan gunakan panas tinggi"
            ],
            menyetrika: [
                "Gunakan suhu rendah",
                "Sebaiknya gunakan kain pelapis saat menyetrika"
            ]
        },
        "VISCOSE": {
            displayName: "VISCOSE",
            mencuci: [
                "Sebaiknya cuci menggunakan tangan",
                "Gunakan air dingin",
                "Gunakan deterjen lembut",
                "Jangan menggosok terlalu keras",
                "Jangan diperas kuat"
            ],
            mengeringkan: [
                "Jemur di tempat teduh",
                "Hindari paparan matahari langsung",
                "Keringkan secara perlahan"
            ],
            menyetrika: [
                "Gunakan suhu rendah hingga sedang",
                "Setrika dari bagian dalam jika memungkinkan"
            ]
        },
        "COTTON-POLYESTER": {
            displayName: "COTTON-POLYESTER (DRILL)",
            mencuci: [
                "Gunakan air dingin atau hangat",
                "Gunakan deterjen secukupnya",
                "Bersihkan noda dengan lembut",
                "Hindari mengucek terlalu keras"
            ],
            mengeringkan: [
                "Jemur di tempat teduh",
                "Balik pakaian sebelum dijemur",
                "Hindari paparan matahari langsung terlalu lama"
            ],
            menyetrika: [
                "Gunakan suhu sedang",
                "Hindari suhu terlalu tinggi",
                "Setrika dari bagian dalam untuk membantu menjaga warna"
            ]
        }
    };

    // Elemen DOM
    const btnJelajahi = document.getElementById('btn-jelajahi');
    const btnKamera = document.getElementById('btn-kamera');
    const inputJelajahi = document.getElementById('input-jelajahi');
    const inputKamera = document.getElementById('input-kamera');

    const uploadDropzone = document.getElementById('upload-dropzone');
    const dropzoneContent = document.getElementById('dropzone-content');
    const previewWrapper = document.getElementById('preview-wrapper');
    const imagePreview = document.getElementById('image-preview');
    const btnReset = document.getElementById('btn-reset');

    const btnAnalisis = document.getElementById('btn-analisis');
    const btnAnalisisLainnya = document.getElementById('btn-analisis-lainnya');
    const resultContainer = document.getElementById('result-container');

    const resJenisKain = document.getElementById('res-jenis-kain');
    const resMencuci = document.getElementById('res-mencuci');
    const resMengeringkan = document.getElementById('res-mengeringkan');
    const resMenyetrika = document.getElementById('res-menyetrika');

    let model = null;

    // Trigger Input File
    if (btnJelajahi) btnJelajahi.addEventListener('click', () => inputJelajahi.click());
    if (btnKamera) btnKamera.addEventListener('click', () => inputKamera.click());

    // Pratinjau Foto
    function handleFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Harap pilih file gambar (JPG/PNG).');
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            imagePreview.src = event.target.result;
            dropzoneContent.style.display = 'none';
            previewWrapper.style.display = 'flex';
            uploadDropzone.classList.add('has-image');
            resetResultView();
        };
        reader.readAsDataURL(file);
    }

    if (inputJelajahi) inputJelajahi.addEventListener('change', handleFileSelect);
    if (inputKamera) inputKamera.addEventListener('change', handleFileSelect);

    // Reset Semua Input & Tampilan
    function resetAll() {
        imagePreview.src = '';
        if (inputJelajahi) inputJelajahi.value = '';
        if (inputKamera) inputKamera.value = '';
        previewWrapper.style.display = 'none';
        dropzoneContent.style.display = 'flex';
        uploadDropzone.classList.remove('has-image');
        resetResultView();

        uploadDropzone.scrollIntoView({ behavior: 'smooth' });
    }

    function resetResultView() {
        resultContainer.style.display = 'none';
        btnAnalisisLainnya.style.display = 'none';
        btnAnalisis.style.display = 'block';
    }

    if (btnReset) btnReset.addEventListener('click', resetAll);
    if (btnAnalisisLainnya) btnAnalisisLainnya.addEventListener('click', resetAll);

    // Load Model Teachable Machine
    async function loadModel() {
        if (model) return model;
        const modelURL = MODEL_URL + "model.json";
        const metadataURL = MODEL_URL + "metadata.json";
        model = await tmImage.load(modelURL, metadataURL);
        return model;
    }

    // Fungsi Pencocokan Nama Kain dari Label AI
    function matchFabricKey(className) {
        const label = className.toUpperCase();
        if (label.includes("DRILL") || label.includes("COTTON-POLYESTER") || (label.includes("COTTON") && label.includes("POLYESTER"))) {
            return "COTTON-POLYESTER";
        }
        if (label.includes("COTTON") || label.includes("KATUN")) {
            return "COTTON";
        }
        if (label.includes("POLYESTER")) {
            return "POLYESTER";
        }
        if (label.includes("WOOL") || label.includes("WOL")) {
            return "WOOL";
        }
        if (label.includes("VISCOSE")) {
            return "VISCOSE";
        }
        return "COTTON"; // Default fallback
    }

    // Render Daftar Poin
    function renderList(targetElement, itemsArray) {
        targetElement.innerHTML = '';
        itemsArray.forEach(text => {
            const li = document.createElement('li');
            li.textContent = text;
            targetElement.appendChild(li);
        });
    }

    // Eksekusi Analisis
    if (btnAnalisis) {
        btnAnalisis.addEventListener('click', async () => {
            if (!imagePreview.src || previewWrapper.style.display === 'none') {
                alert('Silakan pilih atau ambil foto baju terlebih dahulu!');
                return;
            }

            const originalBtnText = btnAnalisis.textContent;
            btnAnalisis.textContent = 'Memuat AI...';
            btnAnalisis.disabled = true;

            try {
                if (!model) {
                    await loadModel();
                }

                btnAnalisis.textContent = 'Menganalisis...';
                const predictions = await model.predict(imagePreview);
                
                // Urutkan prediksi dari nilai probability terbesar ke terkecil
                predictions.sort((a, b) => b.probability - a.probability);

                const topResult = predictions[0];
                
                // Ubah nilai probability (0 - 1) menjadi persentase (0 - 100%)
                const confidencePercent = Math.round(topResult.probability * 100);

                // Pengecekan Batas Minimal Confidence (Threshold 40%)
                if (confidencePercent < 60) {
                    alert(`Gambar kurang jelas atau serat kain tidak terdeteksi (Tingkat kepastian hanya ${confidencePercent}%). Harap ambil foto serat kain dengan pencahayaan yang lebih terang.`);
                    return;
                }

                const matchedKey = matchFabricKey(topResult.className);
                const data = FABRIC_DATABASE[matchedKey];

                // Menampilkan Nama Jenis Kain beserta Persentase Confidence AI
                resJenisKain.textContent = `${data.displayName} (${confidencePercent}% Yakin)`;

                // Render detail daftar rekomendasi perawatan
                renderList(resMencuci, data.mencuci);
                renderList(resMengeringkan, data.mengeringkan);
                renderList(resMenyetrika, data.menyetrika);

                // Ganti tombol dan tampilkan kartu hasil
                btnAnalisis.style.display = 'none';
                btnAnalisisLainnya.style.display = 'block';
                resultContainer.style.display = 'flex';

            } catch (error) {
                console.error("Gagal menganalisis:", error);
                alert("Gagal menganalisis gambar. Pastikan koneksi internet terhubung.");
            } finally {
                btnAnalisis.textContent = originalBtnText;
                btnAnalisis.disabled = false;
            }
        });
    }
});