Vue.component('order-form', {
    template: `
    <div class="modal-content" @keyup.enter="saveData">
        <h3>Form Bahan Ajar</h3>
        
        <input v-model="form.kode" placeholder="Kode">
        <input v-model="form.judul" placeholder="Judul">
        <input v-model="form.kategori" placeholder="Kategori">
        <input v-model="form.upbjj" placeholder="UPBJJ">
        <input v-model="form.lokasiRak" placeholder="Rak">
        <input type="number" v-model.number="form.harga" placeholder="Harga">
        <input type="number" v-model.number="form.qty" placeholder="Stok">
        <input type="number" v-model.number="form.safety" placeholder="Safety">

        <div style="margin-bottom: 20px;">
            <button @click="saveData">Simpan Data</button>
            <button @click="$emit('close')">Tutup</button>
        </div>
    </div>
    `,
    data() {
        return {
            form: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0 }
        };
    },
    methods: {
        saveData() {
            if (!this.form.kode || !this.form.judul) {
                alert("Kode dan Judul wajib diisi!");
                return;
            }
            
            this.$emit('save', { ...this.form });
            this.$emit('close'); 
        }
    }
});