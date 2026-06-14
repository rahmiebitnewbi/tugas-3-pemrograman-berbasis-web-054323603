async function initApp() {
    const templates = ['stock-table', 'do-tracking', 'order-form', 'status-badge', 'app-modal'];
    for (let name of templates) {
        try {
            const response = await fetch(`templates/${name}.html`);
            const html = await response.text();
            document.body.insertAdjacentHTML('beforeend', html);
        } catch (err) { console.error(err); }
    }
    startVue();
}

function startVue() {
    var app = new Vue({
        el: '#app',
        
        data: {
            state: {
                tab: 'home',
                stok: [],
                tracking: [],
                isModalOpen: false
            },
           trackingFormatted: [],
           restock: [],

            filter: { upbjj: '', kategori: '', hanyaStokMenipis: false },
            sortBy: 'judul',
            form: { kode: '', judul: '', kategori: '', upbjj: '', qty: 0, safety: 0, harga: 0, catatanHTML: '' },
            isEditing: false
        },
        computed: {
            upbjjList() {
                return [...new Set(this.state.stok.map(item => item.upbjj))];
            },
            kategoriList() {
                if (!this.filter.upbjj) return [];
                const filtered = this.state.stok.filter(item => item.upbjj === this.filter.upbjj);
                return [...new Set(filtered.map(item => item.kategori))];
            },
            filteredStok() {
                if (!this.state.stok) return [];
                let result = [...this.state.stok];

                if (this.filter.upbjj && this.filter.upbjj !== "") {
                    result = result.filter(item => item.upbjj === this.filter.upbjj);
                }
                if (this.filter.kategori && this.filter.kategori !== "") {
                    result = result.filter(item => item.kategori === this.filter.kategori);
                }
                if (this.filter.hanyaStokMenipis) {
                    result = result.filter(item => item.qty < item.safety || item.qty === 0);
                }
                
                result.sort((a, b) => {
                    if (this.sortBy === 'judul') return (a.judul || "").localeCompare(b.judul || "");
                    if (this.sortBy === 'stok') return (a.qty || 0) - (b.qty || 0);
                    if (this.sortBy === 'harga') return (a.harga || 0) - (b.harga || 0);
                    return 0;
                });
                return result; 
            },
            daftarPesananOtomatis() {
                return this.state && this.state.stok ? this.state.stok.filter(item => item.qty <= item.safety) : [];
                }

        },
        methods: {
            resetFilters() {
                this.filter.upbjj = '';
                this.filter.kategori = '';
                this.filter.hanyaStokMenipis = false;
                this.sortBy = 'judul';
            },
            handleDelete(item) {
                if (confirm('Yakin ingin menghapus ' + item.judul + '?')) {
                    const index = this.state.stok.indexOf(item);
                    if (index > -1) this.state.stok.splice(index, 1);
                }
            },
            
            
            handleSave(newData) {
                    if (this.isEditing) {
                        // Jika sedang edit, update item yang ada
                        const index = this.state.stok.findIndex(i => i.kode === newData.kode);
                        if (index > -1) Vue.set(this.state.stok, index, newData);
                    } else {
                        // Jika baru, push ke state.stok (BUKAN this.items)
                        this.state.stok.push(newData);
                    }
                    this.state.isModalOpen = false;
                    this.isEditing = false;
                },
            handleSaveDO(newEntry) {
                
                this.trackingList.push(newEntry);
                console.log("Panjang trackingList saat ini:", this.trackingList.length);
             
              
            },
            saveDO(newData) {
                this.trackingList.push(newData);
                localStorage.setItem('trackingData', JSON.stringify(this.trackingList));
            },   
                
            openModal(mode, item = null) {
                    if (mode === 'edit') {
                        this.form = { ...item };
                        this.isEditing = true;
                    } else {
                        // Reset form
                        this.form = { kode: '', judul: '', kategori: '', upbjj: '', qty: 0, safety: 0, harga: 0, catatanHTML: '' };
                        this.isEditing = false;
                    }
                    this.state.isModalOpen = true;
                },

           
            addTrackingProgress(doItem, keterangan) {
                const progressEntry = {
                    waktu: new Date().toLocaleDateString('id-ID', { 
                        day: 'numeric', month: 'long', year: 'numeric', 
                        hour: '2-digit', minute: '2-digit' 
                    }),
                    keterangan: keterangan
                };
                doItem.progress = doItem.progress || [];
                doItem.progress.push(progressEntry);
            },
            handleSaveTracking(newData) {
                console.log("Data diterima di app.js:", newData); // Cek console untuk debug
                this.trackingFormatted.push(newData); 
                localStorage.setItem('trackingData', JSON.stringify(this.trackingFormatted));
                alert("Data berhasil ditambahkan!");
            },
        watch: {
            // Watcher 1: Memantau perubahan tab
            'state.tab'(newVal, oldVal) {
                console.log(`Navigasi berpindah dari ${oldVal} ke ${newVal}`);
            },
            
            // Watcher 2: Memantau perubahan input filter UPBJJ
            'filter.upbjj'(newVal) {
                console.log("Filter UPBJJ diubah ke: " + newVal);
                this.filter.kategori = ''; // Reset kategori otomatis saat UPBJJ ganti
            }
        }   

        },
        async created() {
            // 1. Ambil data dari API atau localStorage (pilih satu sumber kebenaran)
            // Jika Anda ingin menggunakan API, pastikan API-nya menyimpan data terbaru
            const data = await api.getData();
            
            // 2. Inisialisasi data
            this.state.stok = data.stok || [];
            this.paket = data.paket || [];
            this.upbjjList = data.upbjjList || [];
            
            // 3. Gabungkan logika pengolahan data
            if (data.tracking && data.tracking.length > 0) {
                this.trackingFormatted = data.tracking.map(item => {
                    const noDO = Object.keys(item)[0];
                    return {
                        noDO: noDO,
                        ...item[noDO]
                    };
                });
            } else {
                // Jika API kosong, baru ambil dari localStorage
                const savedData = localStorage.getItem('trackingData');
                this.trackingFormatted = savedData ? JSON.parse(savedData) : [];
            }
        }
    });
}
initApp();