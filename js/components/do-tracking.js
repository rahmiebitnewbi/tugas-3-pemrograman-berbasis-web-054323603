Vue.component('do-tracking', {
    template: '#tpl-do-tracking',
    props: ['trackingList', 'paketList', 'upbjjList'],
    data() {
        return {
            searchQuery: '',
            showForm: false,
            form: { nim: '', nama: '', ekspedisi: '', paketKode: '', total: 0, tanggal: '' },
            selectedPaket: null
        };
    },
    computed: {
        generatedDO() {
            console.log("Isi trackingList saat ini:", this.trackingList); 
        
            const count = this.trackingList.length + 1;
            return `DO${new Date().getFullYear()}-${String(count).padStart(3, '0')}`;
        },
        filteredTracking() {
            if (!this.searchQuery) return this.trackingList;
            const q = this.searchQuery.toLowerCase();
            return this.trackingList.filter(i => 
                (i.noDO && i.noDO.toLowerCase().includes(q)) || 
                (i.nim && i.nim.toLowerCase().includes(q))
            );
        }
    },
    methods: {
        
        handleSearch() {
            console.log("Mencari:", this.searchQuery);
        },

        getNewDONumber() {
            const year = new Date().getFullYear();
            const count = this.trackingList.length + 1;
            return `DO${year}-${String(count).padStart(3, '0')}`;
        },
        resetSearch() {
            this.searchQuery = '';
        },
        
       
        updateTotal() {
            const selected = this.paketList.find(p => p.kode === this.form.paketKode);
            this.form.total = selected ? selected.harga : 0;
        },
        updateDetail() {
            this.selectedPaket = this.paketList.find(p => p.kode === this.form.paketKode);
            if (this.selectedPaket) {
                this.form.total = this.selectedPaket.harga;
            }
        },
        
        formatCurrency(val) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);
        },
        formatTanggal(date) {
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            return new Date(date).toLocaleDateString('id-ID', options);
        },


        getTanggalHariIni() {
                const options = { day: 'numeric', month: 'long', year: 'numeric' };
                return new Date().toLocaleDateString('id-ID', options);
            },
        
    
        saveDO() {
        if (!this.form.nim || !this.form.nama || !this.form.tanggal || !this.form.ekspedisi || !this.form.paketKode) {
            alert("Harap lengkapi Data!");
            return;
        }
            const newEntry = {
                noDO: this.generatedDO, // Pastikan ini ada
                nim: this.form.nim,
                nama: this.form.nama,
                tanggal: this.form.tanggal,
                ekspedisi: this.form.ekspedisi,
                paketKode: this.form.paketKode,
                total: this.form.total,
                perjalanan: []
            };
            this.$emit('save-do', newEntry);
            this.showForm = false;
            // Reset form
            this.form = { nim: '', nama: '', ekspedisi: '', paketKode: '', total: 0, tanggal: '' };
            this.selectedPaket = null;
        },
        
        
        addProgress(item) {
            const keterangan = prompt("Masukkan keterangan progres:");
            if (keterangan) {
                const newProgress = {
                    waktu: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
                    keterangan: keterangan
                };
                
                
                if (!item.perjalanan) {
                    this.$set(item, 'perjalanan', []);
                }
                item.perjalanan.push(newProgress);
            }
        }


    }
});